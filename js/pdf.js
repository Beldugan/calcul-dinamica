function exportPDF() {

    const { jsPDF } = window.jspdf;
    let doc = new jsPDF();

    let text = document.getElementById("output").innerText;

    doc.setFontSize(12);
    doc.text(text, 10, 10);

    doc.save("rezultate_dinamica.pdf");
}
