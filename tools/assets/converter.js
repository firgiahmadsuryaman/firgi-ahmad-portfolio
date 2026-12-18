(() => {
  "use strict";
  const body = document.body;
  const tool = body.dataset.tool;
  const input = document.getElementById("fileInput");
  const dropZone = document.getElementById("dropZone");
  const chooseButton = document.getElementById("chooseButton");
  const processButton = document.getElementById("processButton");
  const clearButton = document.getElementById("clearButton");
  const downloadButton = document.getElementById("downloadButton");
  const fileName = document.getElementById("fileName");
  const status = document.getElementById("statusMessage");
  const progressWrap = document.getElementById("progressWrap");
  const progressBar = document.getElementById("progressBar");
  const progressLabel = document.getElementById("progressLabel");
  const progressValue = document.getElementById("progressValue");
  const fileList = document.getElementById("fileList");
  const pageSize = document.getElementById("pageSize");
  const quality = document.getElementById("quality");
  let selectedFiles = [];
  let busy = false;
  let pendingDownload = null;
  const isIndonesian = (document.documentElement.lang || "").toLowerCase().startsWith("id");

  const track = (eventName, extra = {}) => {
    if (typeof window.gtag === "function") window.gtag("event", eventName, { tool_name: tool, ...extra });
  };
  const formatBytes = (size) => {
    if (size < 1024 * 1024) return (size / 1024).toFixed(0) + " KB";
    return (size / (1024 * 1024)).toFixed(1) + " MB";
  };
  const safeName = (name) => name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9_-]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 70) || "converted";
  const setStatus = (message, type = "") => {
    status.textContent = message;
    status.className = "status-message" + (type ? " " + type : "");
  };
  const setProgress = (value, label) => {
    progressWrap.classList.add("visible");
    progressBar.style.width = Math.max(0, Math.min(100, value)) + "%";
    progressValue.textContent = Math.round(value) + "%";
    progressLabel.textContent = label;
  };
  const resetProgress = () => {
    progressWrap.classList.remove("visible");
    progressBar.style.width = "0%";
    progressValue.textContent = "0%";
    progressLabel.textContent = "Ready";
  };
  const refreshControls = () => {
    const hasSelection = selectedFiles.length > 0;
    const hasDownload = Boolean(pendingDownload);
    if (input) input.disabled = busy || hasSelection;
    if (chooseButton) chooseButton.disabled = busy || hasSelection;
    if (clearButton) clearButton.disabled = busy || !hasSelection;
    if (processButton) processButton.disabled = busy || !hasSelection || hasDownload;
    if (downloadButton) downloadButton.disabled = busy || !hasDownload;
    if (dropZone) {
      dropZone.classList.toggle("locked", hasSelection);
      dropZone.setAttribute("aria-disabled", hasSelection ? "true" : "false");
    }
  };
  const setBusy = (value) => {
    busy = value;
    refreshControls();
  };
  const clearPendingDownload = () => {
    pendingDownload = null;
    if (downloadButton) {
      downloadButton.hidden = true;
      downloadButton.disabled = true;
    }
  };
  const prepareDownload = (blob, name, extension) => {
    pendingDownload = { blob, name };
    if (downloadButton) {
      downloadButton.textContent = (isIndonesian ? "Unduh " : "Download ") + extension;
      downloadButton.hidden = false;
    }
    refreshControls();
  };
  const triggerDownload = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = name;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    track("download_clicked", { output_type: name.split(".").pop() });
  };

  function acceptFiles(list) {
    const files = Array.from(list || []);
    if (!files.length) return;
    if (selectedFiles.length) {
      setStatus(
        isIndonesian
          ? "File sudah dipilih. Klik Batal pilihan sebelum memilih file lain."
          : "Files are already selected. Click Cancel selection before choosing different files.",
        "error"
      );
      return;
    }
    if (tool === "pdf-to-jpg") {
      const file = files[0];
      if (!file || (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf")) {
        setStatus("Please select a PDF file.", "error");
        return;
      }
      if (file.size > 30 * 1024 * 1024) {
        setStatus("This file is larger than the 30 MB limit. Choose a smaller PDF.", "error");
        return;
      }
      selectedFiles = [file];
      fileName.textContent = file.name + " · " + formatBytes(file.size);
    } else {
      const valid = files.filter(file => /\.jpe?g$/i.test(file.name) || file.type === "image/jpeg");
      if (valid.length !== files.length) {
        setStatus(
          isIndonesian
            ? "Hanya gambar JPG/JPEG yang didukung. Pilihan ditolak; silakan pilih ulang."
            : "Only JPG/JPEG images are supported. Selection rejected; please choose again.",
          "error"
        );
        return;
      }
      const total = valid.reduce((sum, file) => sum + file.size, 0);
      if (valid.length > 30) {
        setStatus(isIndonesian ? "Maksimal 30 gambar untuk sekali konversi." : "A maximum of 30 images can be converted at once.", "error");
        return;
      }
      if (total > 60 * 1024 * 1024) {
        setStatus(isIndonesian ? "Total ukuran gambar maksimal 60 MB." : "The combined image size must be 60 MB or less.", "error");
        return;
      }
      selectedFiles = valid;
      fileName.textContent = valid.length + " JPG image(s) · " + formatBytes(total);
      renderFileList();
    }
    clearPendingDownload();
    refreshControls();
    resetProgress();
    track("file_selected", { file_count: selectedFiles.length, file_size_bucket: selectedFiles[0] ? (selectedFiles[0].size < 5e6 ? "under_5mb" : selectedFiles[0].size < 20e6 ? "5_to_20mb" : "over_20mb") : "unknown" });
    setStatus(
      isIndonesian
        ? "File dipilih. Untuk mengganti file, klik Batal pilihan terlebih dahulu."
        : "Files selected. To choose different files, click Cancel selection first."
    );
  }

  function renderFileList() {
    if (!fileList) return;
    fileList.replaceChildren();
    selectedFiles.forEach((file, index) => {
      const row = document.createElement("div");
      row.className = "file-item";
      const label = document.createElement("span");
      label.textContent = (index + 1) + ". " + file.name + " · " + formatBytes(file.size);
      row.append(label);
      fileList.appendChild(row);
    });
  }

  function clearFiles() {
    selectedFiles = [];
    input.value = "";
    fileName.textContent = isIndonesian ? "Belum ada file dipilih" : "No file selected";
    if (fileList) fileList.replaceChildren();
    clearPendingDownload();
    refreshControls();
    resetProgress();
    setStatus(isIndonesian ? "Pilihan dibatalkan. Silakan pilih file yang benar." : "Selection cancelled. Choose the correct file to continue.");
  }

  async function convertPdfToJpg() {
    const file = selectedFiles[0];
    if (!file) return;
    setBusy(true);
    resetProgress();
    setStatus("Loading the PDF conversion engine…");
    track("conversion_started", { tool_name: tool });
    clearPendingDownload();
    refreshControls();
    let loadingTask = null;
    try {
      const [pdfModule, zipModule] = await Promise.all([
        import("https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.mjs"),
        import("https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm")
      ]);
      const pdfjs = pdfModule;
      const JSZip = zipModule.default || zipModule;
      pdfjs.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/build/pdf.worker.mjs";
      const data = new Uint8Array(await file.arrayBuffer());
      loadingTask = pdfjs.getDocument({ data });
      const pdf = await loadingTask.promise;
      if (pdf.numPages > 50) {
        throw new Error("This PDF has " + pdf.numPages + " pages. The current limit is 50 pages per conversion.");
      }
      const zip = new JSZip();
      const base = safeName(file.name);
      const imageQuality = Number(quality.value) / 100;
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const baseViewport = page.getViewport({ scale: 1.8 });
        const pixelRatio = Math.min(1, Math.sqrt(16000000 / (baseViewport.width * baseViewport.height)));
        const viewport = page.getViewport({ scale: 1.8 * pixelRatio });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const context = canvas.getContext("2d", { alpha: false });
        if (!context) throw new Error("Your browser could not create a canvas for this page.");
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: context, viewport }).promise;
        const imageBlob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", imageQuality));
        if (!imageBlob) throw new Error("The browser could not export page " + pageNumber + " as JPG.");
        zip.file(base + "-page-" + String(pageNumber).padStart(3, "0") + ".jpg", imageBlob);
        canvas.width = 0;
        canvas.height = 0;
        page.cleanup();
        setProgress((pageNumber / pdf.numPages) * 82, "Rendering page " + pageNumber + " of " + pdf.numPages);
      }
      const archive = await zip.generateAsync({ type: "blob", compression: "DEFLATE", compressionOptions: { level: 4 } }, metadata => {
        setProgress(82 + metadata.percent * 0.18, "Preparing your JPG download");
      });
      prepareDownload(archive, base + "-jpg-images.zip", "ZIP");
      setProgress(100, "Conversion complete");
      setStatus(
        isIndonesian
          ? pdf.numPages + " halaman berhasil dikonversi. Periksa pilihan file, lalu klik Unduh ZIP untuk menyimpan hasil."
          : pdf.numPages + " page(s) converted successfully. Review the selected file, then click Download ZIP to save the result.",
        "success"
      );
      track("conversion_succeeded", { page_count: pdf.numPages });
    } catch (error) {
      console.error("PDF to JPG conversion failed", error);
      setStatus(error && error.message ? error.message : "Conversion failed. Try another PDF or a modern browser.", "error");
      track("conversion_failed", { error_type: error && error.name ? error.name : "unknown" });
    } finally {
      if (loadingTask && typeof loadingTask.destroy === "function" && !loadingTask.destroyed) {
        try {
          await loadingTask.destroy();
        } catch (cleanupError) {
          console.warn("PDF.js worker cleanup failed", cleanupError);
        }
      }
      setBusy(false);
    }
  }

  function hasJpegSignature(bytes) {
    return bytes && bytes.length >= 3 &&
      bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }

  async function imageDimensions(file) {
    const url = URL.createObjectURL(file);
    try {
      const dimensions = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
        image.onerror = () => reject(new Error("Could not read " + file.name + ". The image may be damaged or unsupported by this browser."));
        image.src = url;
      });
      return dimensions;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function rasterizeJpeg(file) {
    const url = URL.createObjectURL(file);
    try {
      const image = await new Promise((resolve, reject) => {
        const element = new Image();
        element.onload = () => resolve(element);
        element.onerror = () => reject(new Error("Could not decode " + file.name + ". Open it in an image editor and save it as a standard JPG/JPEG."));
        element.src = url;
      });

      const sourceWidth = image.naturalWidth;
      const sourceHeight = image.naturalHeight;
      if (!sourceWidth || !sourceHeight) {
        throw new Error("Could not read the dimensions of " + file.name + ".");
      }

      // Limit canvas dimensions when normalizing unusual or mislabeled image files.
      const scale = Math.min(1, 6000 / Math.max(sourceWidth, sourceHeight));
      const width = Math.max(1, Math.round(sourceWidth * scale));
      const height = Math.max(1, Math.round(sourceHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { alpha: false });
      if (!context) throw new Error("Your browser could not prepare " + file.name + " for PDF conversion.");

      // Flatten transparent pixels onto white so the resulting JPEG is valid and predictable.
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, width, height);
      context.drawImage(image, 0, 0, width, height);

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(result => {
          if (result) resolve(result);
          else reject(new Error("Your browser could not encode " + file.name + " as JPEG."));
        }, "image/jpeg", 0.94);
      });
      const bytes = new Uint8Array(await blob.arrayBuffer());
      if (!hasJpegSignature(bytes)) {
        throw new Error("The browser did not produce a valid JPEG for " + file.name + ".");
      }
      return { bytes, width, height };
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function prepareJpegForPdf(file) {
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (hasJpegSignature(bytes)) {
      return { bytes, dimensions: await imageDimensions(file) };
    }

    // Some files use a .jpg name or image/jpeg MIME type without containing JPEG data.
    const normalized = await rasterizeJpeg(file);
    return {
      bytes: normalized.bytes,
      dimensions: { width: normalized.width, height: normalized.height }
    };
  }

  async function convertJpgToPdf() {
    if (!selectedFiles.length) return;
    setBusy(true);
    resetProgress();
    setStatus("Loading the PDF creation engine…");
    track("conversion_started", { tool_name: tool });
    clearPendingDownload();
    refreshControls();
    try {
      const pdfModule = await import("https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm");
      const PDFDocument = pdfModule.PDFDocument;
      const pdf = await PDFDocument.create();
      pdf.setTitle("JPG images converted to PDF");
      pdf.setCreator("Firgi Tools");
      pdf.setProducer("Firgi Tools");
      const size = pageSize.value;
      for (let index = 0; index < selectedFiles.length; index += 1) {
        const file = selectedFiles[index];
        const prepared = await prepareJpegForPdf(file);
        let jpg;
        try {
          jpg = await pdf.embedJpg(prepared.bytes);
        } catch (embedError) {
          // Re-encode once if the file has a JPEG header but uses an encoding pdf-lib cannot parse.
          try {
            const normalized = await rasterizeJpeg(file);
            jpg = await pdf.embedJpg(normalized.bytes);
            prepared.dimensions = { width: normalized.width, height: normalized.height };
          } catch (normalizationError) {
            throw new Error(
              "Could not convert " + file.name + " into a valid JPEG. Try opening it and saving it again as JPG/JPEG."
            );
          }
        }
        const dimensions = prepared.dimensions;
        let pageWidth;
        let pageHeight;
        if (size === "a4") {
          pageWidth = dimensions.width >= dimensions.height ? 841.89 : 595.28;
          pageHeight = dimensions.width >= dimensions.height ? 595.28 : 841.89;
        } else if (size === "letter") {
          pageWidth = dimensions.width >= dimensions.height ? 792 : 612;
          pageHeight = dimensions.width >= dimensions.height ? 612 : 792;
        } else {
          const scale = Math.min(0.75, 1440 / Math.max(dimensions.width, dimensions.height));
          pageWidth = Math.max(1, dimensions.width * scale);
          pageHeight = Math.max(1, dimensions.height * scale);
        }
        const page = pdf.addPage([pageWidth, pageHeight]);
        let drawWidth = pageWidth;
        let drawHeight = pageHeight;
        if (size !== "image") {
          const margin = 24;
          const availableWidth = pageWidth - margin * 2;
          const availableHeight = pageHeight - margin * 2;
          const scale = Math.min(availableWidth / dimensions.width, availableHeight / dimensions.height);
          drawWidth = dimensions.width * scale;
          drawHeight = dimensions.height * scale;
        }
        page.drawImage(jpg, {
          x: (pageWidth - drawWidth) / 2,
          y: (pageHeight - drawHeight) / 2,
          width: drawWidth,
          height: drawHeight
        });
        setProgress(((index + 1) / selectedFiles.length) * 92, "Adding image " + (index + 1) + " of " + selectedFiles.length);
      }
      const bytes = await pdf.save();
      const output = new Blob([bytes], { type: "application/pdf" });
      prepareDownload(output, "firgi-tools-images.pdf", "PDF");
      setProgress(100, "Conversion complete");
      setStatus(
        isIndonesian
          ? selectedFiles.length + " gambar berhasil digabungkan. Periksa pilihan file, lalu klik Unduh PDF untuk menyimpan hasil."
          : selectedFiles.length + " image(s) combined successfully. Review the selected files, then click Download PDF to save the result.",
        "success"
      );
      track("conversion_succeeded", { file_count: selectedFiles.length });
    } catch (error) {
      console.error("JPG to PDF conversion failed", error);
      setStatus(error && error.message ? error.message : "Conversion failed. Check that all images are valid JPG files.", "error");
      track("conversion_failed", { error_type: error && error.name ? error.name : "unknown" });
    } finally {
      setBusy(false);
    }
  }

  if (!input || !dropZone || !processButton || !status) return;
  chooseButton?.addEventListener("click", () => input.click());
  input.addEventListener("change", event => {
    acceptFiles(event.target.files);
    // Reset the native input after reading the File objects; selectedFiles owns the locked selection.
    input.value = "";
    refreshControls();
  });
  dropZone.addEventListener("dragover", event => {
    event.preventDefault();
    if (selectedFiles.length || busy) return;
    dropZone.classList.add("dragging");
  });
  dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragging"));
  dropZone.addEventListener("drop", event => {
    event.preventDefault();
    dropZone.classList.remove("dragging");
    if (selectedFiles.length || busy) {
      setStatus(
        isIndonesian
          ? "File sudah dipilih. Klik Batal pilihan sebelum memilih file lain."
          : "Files are already selected. Click Cancel selection before choosing different files.",
        "error"
      );
      return;
    }
    acceptFiles(event.dataTransfer.files);
  });
  processButton.addEventListener("click", () => {
    if (busy) return;
    if (tool === "pdf-to-jpg") convertPdfToJpg();
    if (tool === "jpg-to-pdf") convertJpgToPdf();
  });
  clearButton?.addEventListener("click", clearFiles);
  downloadButton?.addEventListener("click", () => {
    if (busy || !pendingDownload) return;
    const outputType = pendingDownload.name.split(".").pop().toUpperCase();
    triggerDownload(pendingDownload.blob, pendingDownload.name);

    // A browser download click cannot confirm that a file was written to disk.
    // Confirm that the download was handed to the browser, then reset for the next file.
    selectedFiles = [];
    input.value = "";
    fileName.textContent = isIndonesian ? "Belum ada file dipilih" : "No file selected";
    if (fileList) fileList.replaceChildren();
    clearPendingDownload();
    resetProgress();
    refreshControls();
    setStatus(
      isIndonesian
        ? "Unduhan " + outputType + " berhasil dimulai. Silakan pilih file berikutnya."
        : outputType + " download started successfully. Choose the next file to continue.",
      "success"
    );
  });
  clearPendingDownload();
  refreshControls();
  setStatus(isIndonesian ? "Pilih file untuk memulai." : "Choose a file to get started.");
  track("tool_open");
})();