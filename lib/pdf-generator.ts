import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export function generateOutagePDF({
    columns,
    data,
    title = 'Faridabad Power Outage Information',
}: {
    columns: { header: string }[] | string[];
    data: any[];
    title?: string;
}) {
    try {
        const headers = Array.isArray(columns)
            ? columns.map((col: any) => (typeof col === 'string' ? col : col.header))
            : [];
        const tableData = data.map((row: any) =>
            Array.isArray(row) ? row : Object.values(row)
        );

        const siteTitle = 'DHBVN Power Outage Tracker — Live Haryana Outage Status';
        const siteUrl = 'https://www.dhbvnpowercut.in/';

        const doc = new jsPDF();
        doc.setFontSize(11);
        doc.setTextColor(180, 115, 15);
        doc.text(siteTitle, 14, 13);

        doc.setFontSize(15);
        doc.setTextColor(20, 20, 20);
        doc.text(title, 14, 21);

        doc.setFontSize(9.5);
        doc.setTextColor(90, 90, 90);
        doc.text(`Generated on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`, 14, 27);

        doc.setTextColor(25, 100, 200);
        doc.textWithLink(siteUrl, 14, 33, { url: siteUrl });

        doc.setTextColor(20, 20, 20);
        autoTable(doc, {
            head: [headers],
            body: tableData,
            startY: 38,
            margin: { bottom: 18 },
            theme: 'grid',
            headStyles: {
                fillColor: [41, 128, 185],
                textColor: 255,
                fontStyle: 'bold',
            },
            styles: {
                fontSize: 8,
                cellPadding: 2,
            },
            columnStyles: {
                0: { cellWidth: 40 },
                1: { cellWidth: 30 },
                2: { cellWidth: 40 },
                3: { cellWidth: 40 },
                4: { cellWidth: 40 },
            },
        });

        const totalPages = doc.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            const pageHeight = doc.internal.pageSize.getHeight();
            const pageWidth = doc.internal.pageSize.getWidth();
            doc.setFontSize(8.5);
            doc.setTextColor(110, 110, 110);
            doc.text('Source: DHBVN Power Outage Tracker · ', 14, pageHeight - 10);
            const prefixWidth = doc.getTextWidth('Source: DHBVN Power Outage Tracker · ');
            doc.setTextColor(25, 100, 200);
            doc.textWithLink(siteUrl, 14 + prefixWidth, pageHeight - 10, { url: siteUrl });
            doc.setTextColor(110, 110, 110);
            doc.text(`Page ${i} of ${totalPages}`, pageWidth - 14, pageHeight - 10, { align: 'right' });
        }

        doc.save('power-outage-report.pdf');
    } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Failed to generate PDF. Please try again.');
    }
}
