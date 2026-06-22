package com.riguz.pdfconverter.controller;

import com.riguz.pdfconverter.model.ConvertRequest;
import com.riguz.pdfconverter.model.ConvertResponse;
import com.riguz.pdfconverter.service.PdfDownloadService;
import com.riguz.pdfconverter.service.PdfRenderService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/pdf")
public class PdfController {

    private final PdfDownloadService downloadService;
    private final PdfRenderService renderService;
    private final int defaultDpi;
    private final int maxPagesPerRequest;

    public PdfController(
            PdfDownloadService downloadService,
            PdfRenderService renderService,
            @Value("${pdf.default-dpi:150}") int defaultDpi,
            @Value("${pdf.max-pages-per-request:50}") int maxPagesPerRequest) {
        this.downloadService = downloadService;
        this.renderService = renderService;
        this.defaultDpi = defaultDpi;
        this.maxPagesPerRequest = maxPagesPerRequest;
    }

    @PostMapping("/convert")
    public ResponseEntity<?> convert(@RequestBody ConvertRequest request) {
        if (request.getUrl() == null || request.getUrl().isBlank()) {
            return ResponseEntity.badRequest().body("url is required");
        }

        int page = request.getPage() != null ? request.getPage() : 1;
        int pageSize = request.getPageSize() != null ? request.getPageSize() : 10;
        int dpi = request.getDpi() != null ? request.getDpi() : defaultDpi;

        if (page < 1) {
            return ResponseEntity.badRequest().body("page must be >= 1");
        }
        if (pageSize < 1 || pageSize > maxPagesPerRequest) {
            return ResponseEntity.badRequest().body("pageSize must be between 1 and " + maxPagesPerRequest);
        }
        if (dpi < 72 || dpi > 300) {
            return ResponseEntity.badRequest().body("dpi must be between 72 and 300");
        }

        try {
            byte[] pdfBytes = downloadService.download(request.getUrl());
            PdfRenderService.RenderResult result = renderService.renderPages(pdfBytes, page, pageSize, dpi);

            ConvertResponse response = ConvertResponse.builder()
                    .totalPages(result.totalPages())
                    .page(page)
                    .pageSize(pageSize)
                    .pages(result.pages())
                    .build();

            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (java.io.IOException e) {
            return ResponseEntity.status(502).body("Failed to download or process PDF: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Conversion error: " + e.getMessage());
        }
    }
}
