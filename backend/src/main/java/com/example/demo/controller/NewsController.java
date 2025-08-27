package com.example.demo.controller;

import com.example.demo.entity.News;
import com.example.demo.service.NewsService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import javax.annotation.Resource;
import java.util.List;

@RestController
@CrossOrigin
public class NewsController {
    @Resource
    private NewsService newsService;

    @GetMapping("/api/news")
    public List<News> getNews() {
        return newsService.getLatestNews();
    }
} 