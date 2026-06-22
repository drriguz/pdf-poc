package com.riguz.pdfconverter.model;

public class ConvertRequest {
    private String url;
    private Integer page;
    private Integer pageSize;
    private Integer dpi;

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }
    public Integer getPage() { return page; }
    public void setPage(Integer page) { this.page = page; }
    public Integer getPageSize() { return pageSize; }
    public void setPageSize(Integer pageSize) { this.pageSize = pageSize; }
    public Integer getDpi() { return dpi; }
    public void setDpi(Integer dpi) { this.dpi = dpi; }
}
