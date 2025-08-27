package com.example.demo.mapper;

import com.example.demo.entity.News;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;
import java.util.List;

@Mapper
public interface NewsMapper {
    @Select("SELECT id, title, summary, date FROM news ORDER BY date DESC LIMIT 10")
    List<News> getLatestNews();
} 