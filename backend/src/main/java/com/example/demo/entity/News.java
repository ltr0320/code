package com.example.demo.entity;

import java.util.Date;

public class News {
    private Long id;
    private String title;
    private String summary;
    private Date date;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }
    public Date getDate() { return date; }
    public void setDate(Date date) { this.date = date; }
} 