package com.riguz.pdfconverter.service;

import com.riguz.pdfconverter.model.PageImage;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.springframework.stereotype.Service;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;

@Service
public class PdfRenderService {

    public record RenderResult(List<PageImage> pages, int totalPages) {}

    public RenderResult renderPages(byte[] pdfBytes, int startPage, int pageSize, int dpi) throws IOException {
        try (PDDocument document = Loader.loadPDF(pdfBytes)) {
            PDFRenderer renderer = new PDFRenderer(document);
            int totalPages = document.getNumberOfPages();
            int endPage = Math.min(startPage + pageSize - 1, totalPages);

            List<PageImage> pages = new ArrayList<>();
            for (int i = startPage - 1; i < endPage; i++) {
                BufferedImage image = renderer.renderImageWithDPI(i, dpi);
                String pngBase64 = encodeToBase64(image, "png");
                String webpBase64 = encodeToBase64(image, "webp");

                pages.add(PageImage.builder()
                        .pageNumber(i + 1)
                        .width(image.getWidth())
                        .height(image.getHeight())
                        .png(pngBase64)
                        .webp(webpBase64)
                        .build());
            }

            return new RenderResult(pages, totalPages);
        }
    }

    private String encodeToBase64(BufferedImage image, String format) throws IOException {
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageIO.write(image, format, baos);
        return Base64.getEncoder().encodeToString(baos.toByteArray());
    }
}
