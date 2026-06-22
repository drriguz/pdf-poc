package com.riguz.pdfconverter.model;

import java.util.List;

public class ConvertResponse {
    private int totalPages;
    private int page;
    private int pageSize;
    private List<PageImage> pages;

    private ConvertResponse() {}

    public ConvertResponse(int totalPages, int page, int pageSize, List<PageImage> pages) {
        this.totalPages = totalPages;
        this.page = page;
        this.pageSize = pageSize;
        this.pages = pages;
    }

    public int getTotalPages() { return totalPages; }
    public int getPage() { return page; }
    public int getPageSize() { return pageSize; }
    public List<PageImage> getPages() { return pages; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private int totalPages;
        private int page;
        private int pageSize;
        private List<PageImage> pages;

        public Builder totalPages(int totalPages) { this.totalPages = totalPages; return this; }
        public Builder page(int page) { this.page = page; return this; }
        public Builder pageSize(int pageSize) { this.pageSize = pageSize; return this; }
        public Builder pages(List<PageImage> pages) { this.pages = pages; return this; }
        public ConvertResponse build() { return new ConvertResponse(totalPages, page, pageSize, pages); }
    }
}
