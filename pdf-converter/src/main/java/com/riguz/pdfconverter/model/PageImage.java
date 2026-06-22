package com.riguz.pdfconverter.model;

public class PageImage {
    private int pageNumber;
    private int width;
    private int height;
    private String png;
    private String webp;

    private PageImage() {}

    public PageImage(int pageNumber, int width, int height, String png, String webp) {
        this.pageNumber = pageNumber;
        this.width = width;
        this.height = height;
        this.png = png;
        this.webp = webp;
    }

    public int getPageNumber() { return pageNumber; }
    public int getWidth() { return width; }
    public int getHeight() { return height; }
    public String getPng() { return png; }
    public String getWebp() { return webp; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private int pageNumber;
        private int width;
        private int height;
        private String png;
        private String webp;

        public Builder pageNumber(int pageNumber) { this.pageNumber = pageNumber; return this; }
        public Builder width(int width) { this.width = width; return this; }
        public Builder height(int height) { this.height = height; return this; }
        public Builder png(String png) { this.png = png; return this; }
        public Builder webp(String webp) { this.webp = webp; return this; }
        public PageImage build() { return new PageImage(pageNumber, width, height, png, webp); }
    }
}
