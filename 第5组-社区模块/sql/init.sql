-- 话题表
CREATE TABLE IF NOT EXISTS `topic` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL COMMENT '话题名称',
  `cover_image` VARCHAR(500) NOT NULL COMMENT '话题封面图',
  `description` TEXT NOT NULL COMMENT '话题描述',
  `sort` INT DEFAULT 0 COMMENT '排序号，数字越小越靠前',
  `is_deleted` TINYINT DEFAULT 0 COMMENT '软删除 0=正常 1=删除',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='话题表';

-- 游记表
CREATE TABLE IF NOT EXISTS `travel_note` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL COMMENT '发布用户ID',
  `nickname` VARCHAR(100) NOT NULL COMMENT '发布人昵称',
  `title` VARCHAR(255) NOT NULL COMMENT '游记标题',
  `content` TEXT NOT NULL COMMENT '游记正文',
  `images` JSON COMMENT '图片列表 JSON 数组',
  `topic_id` INT DEFAULT 0 COMMENT '关联话题ID',
  `status` VARCHAR(20) DEFAULT 'draft' COMMENT '状态：draft草稿 / pending审核中 / published已发布 / rejected已驳回',
  `reject_reason` TEXT COMMENT '驳回原因',
  `view_count` INT DEFAULT 0 COMMENT '浏览量',
  `like_count` INT DEFAULT 0 COMMENT '点赞数',
  `is_deleted` TINYINT DEFAULT 0 COMMENT '软删除 0=正常 1=删除',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '发布时间',
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='游记表';

-- 评论表
CREATE TABLE IF NOT EXISTS `comment` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `note_id` INT NOT NULL COMMENT '关联游记ID',
  `user_id` INT NOT NULL COMMENT '评论用户ID',
  `nickname` VARCHAR(100) NOT NULL COMMENT '评论人昵称',
  `content` TEXT NOT NULL COMMENT '评论内容',
  `is_deleted` TINYINT DEFAULT 0 COMMENT '软删除 0=正常 1=删除',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评论表';

-- 关注关系表
CREATE TABLE IF NOT EXISTS `follow` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL COMMENT '关注者用户ID',
  `followed_user_id` INT NOT NULL COMMENT '被关注用户ID',
  `is_deleted` TINYINT DEFAULT 0 COMMENT '软删除 0=正常 1=删除',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  UNIQUE KEY `uk_user_followed` (`user_id`, `followed_user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='关注关系表';

-- 点赞表
CREATE TABLE IF NOT EXISTS `note_like` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `note_id` INT NOT NULL COMMENT '游记ID',
  `user_id` INT NOT NULL COMMENT '点赞用户ID',
  `is_deleted` TINYINT DEFAULT 0 COMMENT '软删除 0=正常 1=删除',
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  UNIQUE KEY `uk_note_user` (`note_id`, `user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='游记点赞表';