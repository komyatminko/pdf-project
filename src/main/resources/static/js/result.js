let pdfDoc = null,
      pageNum = 1,
      pageCount = 0,
      scale = 1.0,
      rotation = 0,
      canvas = document.getElementById('pdf-render'),
      ctx = canvas.getContext('2d');
	  
fetch('bytes')
    .then(response => response.arrayBuffer())
    .then(data => {
	      const typedArray = new Uint8Array(data);
		  pdfjsLib.getDocument(typedArray).promise.then(pdf => {
		    pdfDoc = pdf;
		    pageCount = pdf.numPages;
		    document.getElementById('page-count').textContent = pageCount;
		    renderPage(pageNum);
		  });
	  });

  function renderPage(num) {
    pdfDoc.getPage(num).then(page => {
      const viewport = page.getViewport({ scale: scale, rotation: rotation });

      canvas.height = viewport.height;
      canvas.width = viewport.width;

      const renderContext = {
        canvasContext: ctx,
        viewport: viewport
      };
      page.render(renderContext);

      document.getElementById('page-num').textContent = pageNum;
    });
  }

  function prevPage() {
    if (pageNum <= 1) return;
    pageNum--;
    renderPage(pageNum);
  }

  function nextPage() {
    if (pageNum >= pageCount) return;
    pageNum++;
    renderPage(pageNum);
  }

  function zoomIn() {
    scale += 0.25;
    renderPage(pageNum);
  }

  function zoomOut() {
    if (scale <= 0.25) return;
    scale -= 0.25;
    renderPage(pageNum);
  }

  function rotate() {
    rotation = (rotation + 90) % 360;
    renderPage(pageNum);
  }

  function printPDF() {
    fetch('bytes')  
      .then(response => response.arrayBuffer())
      .then(data => {
        const typedArray = new Uint8Array(data);

        const blob = new Blob([typedArray], { type: 'application/pdf' });
        const blobURL = URL.createObjectURL(blob);

        const iframe = document.createElement('iframe');
		iframe.style.display = 'none';
        iframe.src = blobURL;

        document.body.appendChild(iframe);

        iframe.onload = () => {
          iframe.contentWindow.print();

        };
      })
      .catch(error => {
        console.error('Error fetching or printing PDF:', error);
      });
  }

  
  