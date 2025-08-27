# 线虫学网站 (SINC) API接口文档

本文档详细描述了线虫学网站前端项目所需的全部后端API接口，供后端开发人员参考实现。

## API基础信息

- **基础URL**: `/api/v1`
- **响应格式**: 所有API响应均为JSON格式
- **认证方式**: 基于JWT (JSON Web Token)
  - 登录成功后获取token
  - 需要认证的接口在请求头中包含：`Authorization: Bearer {token}`
- **通用状态码**:
  - `200 OK`: 请求成功
  - `201 Created`: 资源创建成功
  - `400 Bad Request`: 请求参数错误
  - `401 Unauthorized`: 未认证或认证失败
  - `403 Forbidden`: 权限不足
  - `404 Not Found`: 资源不存在
  - `500 Internal Server Error`: 服务器内部错误

## 错误响应格式

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "错误描述信息"
  }
}
```

## 1. 用户认证接口

### 1.1 用户注册

- **URL**: `/auth/register`
- **方法**: `POST`
- **描述**: 注册新用户
- **请求体**:

```json
{
  "username": "用户名",
  "email": "用户邮箱",
  "password": "密码",
  "confirmPassword": "确认密码"
}
```

- **成功响应** (201 Created):

```json
{
  "success": true,
  "data": {
    "userId": "用户ID",
    "username": "用户名",
    "email": "用户邮箱",
    "createdAt": "创建时间"
  }
}
```

### 1.2 用户登录

- **URL**: `/auth/login`
- **方法**: `POST`
- **描述**: 用户登录并获取认证令牌
- **请求体**:

```json
{
  "username": "用户名",
  "password": "密码"
}
```

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "token": "JWT令牌",
    "user": {
      "userId": "用户ID",
      "username": "用户名",
      "email": "用户邮箱",
      "avatarUrl": "头像URL"
    }
  }
}
```

### 1.3 退出登录

- **URL**: `/auth/logout`
- **方法**: `POST`
- **描述**: 用户退出登录
- **需要认证**: 是
- **成功响应** (200 OK):

```json
{
  "success": true,
  "message": "成功退出登录"
}
```

### 1.4 检查认证状态

- **URL**: `/auth/status`
- **方法**: `GET`
- **描述**: 检查当前用户登录状态
- **需要认证**: 是
- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "isAuthenticated": true,
    "user": {
      "userId": "用户ID",
      "username": "用户名",
      "email": "用户邮箱"
    }
  }
}
```

## 2. 用户资料接口

### 2.1 获取用户资料

- **URL**: `/users/profile`
- **方法**: `GET`
- **描述**: 获取当前登录用户的详细资料
- **需要认证**: 是
- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "userId": "用户ID",
    "username": "用户名",
    "email": "用户邮箱",
    "phone": "电话号码",
    "bio": "个人简介",
    "avatarUrl": "头像URL",
    "createdAt": "账号创建时间",
    "lastLogin": "最后登录时间"
  }
}
```

### 2.2 更新用户资料

- **URL**: `/users/profile`
- **方法**: `PUT`
- **描述**: 更新当前登录用户的资料
- **需要认证**: 是
- **请求体**:

```json
{
  "email": "新邮箱",
  "phone": "新电话号码",
  "bio": "新个人简介"
}
```

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "userId": "用户ID",
    "username": "用户名",
    "email": "更新后的邮箱",
    "phone": "更新后的电话号码",
    "bio": "更新后的个人简介",
    "updatedAt": "更新时间"
  }
}
```

### 2.3 上传用户头像

- **URL**: `/users/avatar`
- **方法**: `POST`
- **描述**: 上传或更新用户头像
- **需要认证**: 是
- **请求体**: Form-data 格式，包含图片文件
  - `avatar`: 图片文件 (支持 .jpg, .jpeg, .png, .svg 格式)

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "avatarUrl": "头像URL",
    "updatedAt": "更新时间"
  }
}
```

### 2.4 修改密码

- **URL**: `/users/password`
- **方法**: `PUT`
- **描述**: 修改当前登录用户的密码
- **需要认证**: 是
- **请求体**:

```json
{
  "currentPassword": "当前密码",
  "newPassword": "新密码",
  "confirmPassword": "确认新密码"
}
```

- **成功响应** (200 OK):

```json
{
  "success": true,
  "message": "密码修改成功"
}
```

## 3. 线虫数据接口

### 3.1 获取线虫列表

- **URL**: `/nematodes`
- **方法**: `GET`
- **描述**: 获取线虫数据列表，支持分页和筛选
- **查询参数**:
  - `page`: 页码，默认1
  - `limit`: 每页数量，默认10
  - `sort`: 排序字段，默认 "createdAt"
  - `order`: 排序方向，"asc" 或 "desc"，默认 "desc"
  - `search`: 搜索关键词

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "线虫ID",
        "scientificName": "学名",
        "chineseName": "中文名",
        "phylum": "门",
        "class": "纲",
        "order": "目",
        "family": "科",
        "genus": "属",
        "species": "种",
        "description": "描述摘要",
        "thumbnailUrl": "缩略图URL",
        "createdAt": "创建时间"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalItems": 95,
      "totalPages": 10
    }
  }
}
```

### 3.2 获取线虫详情

- **URL**: `/nematodes/:id`
- **方法**: `GET`
- **描述**: 获取指定线虫的详细信息
- **URL参数**:
  - `id`: 线虫ID

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "id": "线虫ID",
    "scientificName": "学名",
    "chineseName": "中文名",
    "phylum": "门",
    "class": "纲",
    "order": "目",
    "family": "科",
    "genus": "属",
    "species": "种",
    "morphology": {
      "length": "体长范围",
      "width": "体宽范围",
      "stylet": "口针长度",
      "tail": "尾部特征"
    },
    "habitat": "栖息环境",
    "hostPlants": ["寄主植物1", "寄主植物2"],
    "geographicDistribution": ["地理分布1", "地理分布2"],
    "economicImportance": "经济重要性描述",
    "references": ["参考文献1", "参考文献2"],
    "images": [
      {
        "id": "图片ID",
        "url": "图片URL",
        "caption": "图片说明",
        "type": "图片类型" // 例如：microscope, field, symptoms
      }
    ],
    "createdAt": "创建时间",
    "updatedAt": "更新时间"
  }
}
```

### 3.3 获取分类树

- **URL**: `/taxonomy/tree`
- **方法**: `GET`
- **描述**: 获取线虫分类学层级树结构
- **查询参数**:
  - `level`: 分类级别 (phylum, class, order, family, genus)，默认返回所有级别

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": [
    {
      "name": "门名称",
      "count": 46,
      "children": [
        {
          "name": "纲名称",
          "count": 18,
          "children": [
            {
              "name": "目名称",
              "count": 7,
              "children": []
            }
          ]
        }
      ]
    }
  ]
}
```

### 3.4 按分类检索

- **URL**: `/taxonomy/search`
- **方法**: `GET`
- **描述**: 根据分类学信息检索线虫
- **查询参数**:
  - `phylum`: 门
  - `class`: 纲
  - `order`: 目
  - `family`: 科
  - `genus`: 属
  - `page`: 页码，默认1
  - `limit`: 每页数量，默认10

- **成功响应** (200 OK): 与3.1接口相同格式

## 4. 智能鉴定接口

### 4.1 上传鉴定图像

- **URL**: `/identification/upload`
- **方法**: `POST`
- **描述**: 上传线虫图像进行智能鉴定
- **需要认证**: 是
- **请求体**: Form-data 格式，包含图片文件
  - `image`: 线虫图像文件 (支持 .jpg, .jpeg, .png 格式)
  - `description`: 图像描述 (可选)
  - `sampleSource`: 样本来源 (可选)

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "identificationId": "鉴定ID",
    "imageUrl": "上传图像URL",
    "status": "processing", // processing, completed, failed
    "message": "图像已上传，正在处理中"
  }
}
```

### 4.2 获取鉴定结果

- **URL**: `/identification/:id`
- **方法**: `GET`
- **描述**: 获取特定鉴定任务的结果
- **需要认证**: 是
- **URL参数**:
  - `id`: 鉴定ID

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "identificationId": "鉴定ID",
    "imageUrl": "上传图像URL",
    "status": "completed",
    "createdAt": "创建时间",
    "completedAt": "完成时间",
    "results": [
      {
        "scientificName": "可能的学名",
        "confidence": 86.5, // 置信度百分比
        "nematodeId": "线虫ID", // 关联的线虫数据ID
        "matchedFeatures": ["特征1", "特征2"]
      },
      {
        "scientificName": "其他可能的学名",
        "confidence": 62.3,
        "nematodeId": "线虫ID",
        "matchedFeatures": ["特征1", "特征3"]
      }
    ]
  }
}
```

### 4.3 获取用户鉴定历史

- **URL**: `/identification/history`
- **方法**: `GET`
- **描述**: 获取当前用户的鉴定历史记录
- **需要认证**: 是
- **查询参数**:
  - `page`: 页码，默认1
  - `limit`: 每页数量，默认10

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "identificationId": "鉴定ID",
        "imageUrl": "图像URL",
        "status": "completed",
        "topResult": {
          "scientificName": "最可能的学名",
          "confidence": 92.1
        },
        "createdAt": "创建时间"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalItems": 24,
      "totalPages": 3
    }
  }
}
```

## 5. 搜索接口

### 5.1 全局搜索

- **URL**: `/search`
- **方法**: `GET`
- **描述**: 在整个数据库中搜索线虫信息
- **查询参数**:
  - `q`: 搜索关键词
  - `type`: 搜索类型 (all, scientific, chinese, habitat)，默认all
  - `page`: 页码，默认1
  - `limit`: 每页数量，默认10

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "线虫ID",
        "scientificName": "学名",
        "chineseName": "中文名",
        "type": "匹配类型", // scientific, chinese, habitat等
        "highlight": "关键词高亮的摘要",
        "thumbnailUrl": "缩略图URL"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalItems": 38,
      "totalPages": 4
    }
  }
}
```

### 5.2 搜索建议

- **URL**: `/search/suggest`
- **方法**: `GET`
- **描述**: 获取搜索自动完成建议
- **查询参数**:
  - `q`: 搜索前缀
  - `limit`: 返回数量，默认5

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": [
    {
      "text": "建议文本",
      "type": "建议类型" // scientific, chinese, genus等
    }
  ]
}
```

## 6. 数据管理接口 (管理员)

### 6.1 添加线虫数据

- **URL**: `/admin/nematodes`
- **方法**: `POST`
- **描述**: 添加新的线虫数据记录
- **需要认证**: 是 (管理员)
- **请求体**: 包含线虫详细信息的JSON对象

- **成功响应** (201 Created):

```json
{
  "success": true,
  "data": {
    "id": "新添加的线虫ID",
    "message": "线虫数据添加成功"
  }
}
```

### 6.2 更新线虫数据

- **URL**: `/admin/nematodes/:id`
- **方法**: `PUT`
- **描述**: 更新现有线虫数据
- **需要认证**: 是 (管理员)
- **URL参数**:
  - `id`: 线虫ID
- **请求体**: 包含更新信息的JSON对象

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "id": "更新的线虫ID",
    "message": "线虫数据更新成功"
  }
}
```

### 6.3 删除线虫数据

- **URL**: `/admin/nematodes/:id`
- **方法**: `DELETE`
- **描述**: 删除线虫数据
- **需要认证**: 是 (管理员)
- **URL参数**:
  - `id`: 线虫ID

- **成功响应** (200 OK):

```json
{
  "success": true,
  "message": "线虫数据删除成功"
}
```

### 6.4 上传线虫图像

- **URL**: `/admin/nematodes/:id/images`
- **方法**: `POST`
- **描述**: 为线虫数据添加图像
- **需要认证**: 是 (管理员)
- **URL参数**:
  - `id`: 线虫ID
- **请求体**: Form-data 格式，包含图片文件
  - `image`: 图像文件
  - `caption`: 图像说明
  - `type`: 图像类型 (microscope, field, symptoms)

- **成功响应** (201 Created):

```json
{
  "success": true,
  "data": {
    "imageId": "图像ID",
    "url": "图像URL",
    "message": "图像上传成功"
  }
}
```

## 7. 系统设置接口 (管理员)

### 7.1 获取系统信息

- **URL**: `/admin/system/info`
- **方法**: `GET`
- **描述**: 获取系统基本信息和统计数据
- **需要认证**: 是 (管理员)

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "version": "系统版本",
    "status": "系统状态",
    "statistics": {
      "totalNematodes": 总线虫数量,
      "totalUsers": 总用户数,
      "totalIdentifications": 总鉴定次数,
      "activeUsers": 活跃用户数
    },
    "lastBackup": "最后备份时间",
    "systemLoad": 系统负载
  }
}
```

### 7.2 数据备份

- **URL**: `/admin/system/backup`
- **方法**: `POST`
- **描述**: 创建系统数据备份
- **需要认证**: 是 (管理员)

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "backupId": "备份ID",
    "timestamp": "备份时间",
    "size": "备份大小",
    "downloadUrl": "备份下载URL"
  }
}
```

## 8. 多语言支持接口

### 8.1 获取可用语言

- **URL**: `/localization/languages`
- **方法**: `GET`
- **描述**: 获取系统支持的语言列表

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": [
    {
      "code": "cn",
      "name": "简体中文",
      "isDefault": true
    },
    {
      "code": "en",
      "name": "English",
      "isDefault": false
    }
  ]
}
```

### 8.2 获取翻译资源

- **URL**: `/localization/:lang`
- **方法**: `GET`
- **描述**: 获取指定语言的翻译资源
- **URL参数**:
  - `lang`: 语言代码 (cn, en)

- **成功响应** (200 OK):

```json
{
  "success": true,
  "data": {
    "code": "cn",
    "translations": {
      "common": {
        "home": "首页",
        "taxonomy": "分类/索引",
        "identification": "智能鉴定",
        "help": "帮助",
        "login": "登录"
      },
      "search": {
        "placeholder": "输入关键词进行检索...",
        "button": "搜索"
      }
      // 其他翻译键值对
    }
  }
}
```

## 技术实现建议

1. **开发环境**:
   - 推荐使用Express.js (Node.js)、Spring Boot (Java)或Django (Python)
   - 数据库可选择MongoDB、MySQL或PostgreSQL

2. **API安全**:
   - 实现JWT认证机制
   - 添加请求频率限制防止滥用
   - 考虑CORS配置来支持前端跨域请求

3. **图像处理**:
   - 使用云存储服务存储用户上传的图像
   - 实现图像处理中间件以验证和优化上传的图像
   - 考虑使用CDN服务提高图像加载速度

4. **智能鉴定**:
   - 可使用Python的机器学习库(如TensorFlow、PyTorch)
   - 考虑实现异步处理机制处理耗时的鉴定任务
   - 可使用消息队列系统(如RabbitMQ、Redis)管理鉴定任务

5. **性能优化**:
   - 实现API响应缓存
   - 优化数据库查询性能
   - 添加合适的索引提高搜索速度
