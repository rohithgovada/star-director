-- ============================================================================
-- STAR DIRECTOR — MySQL Database Schema
-- India's Complete Film & Entertainment Career Guidance and Creative Platform
-- ============================================================================

CREATE DATABASE IF NOT EXISTS star_director
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE star_director;

-- 1. Users (Aspiring filmmakers, actors, writers, anchors, crew)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  preferred_industry VARCHAR(80) DEFAULT 'Telugu',
  preferred_language VARCHAR(40) DEFAULT 'English',
  primary_role VARCHAR(80) DEFAULT 'Film Director',
  bio TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Movie Projects (My Movie Workspace)
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(180) NOT NULL,
  industry VARCHAR(80) NOT NULL DEFAULT 'Telugu',
  language VARCHAR(50) NOT NULL DEFAULT 'English',
  genre VARCHAR(80) NOT NULL DEFAULT 'Emotional family drama',
  scale VARCHAR(80) NOT NULL DEFAULT 'Medium-budget feature film',
  status ENUM('Concept', 'Scripting', 'Pre-Production', 'Production', 'Post-Production', 'Completed') DEFAULT 'Concept',
  logline TEXT NULL,
  synopsis TEXT NULL,
  notes TEXT NULL,
  blend_industries VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_projects_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Saved Creative Items inside Projects (Stories, Titles, Scenes, Characters, Dialogues, Twists, Climaxes, Anchor Scripts)
CREATE TABLE IF NOT EXISTS project_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  project_id INT NULL,
  user_id INT NOT NULL,
  item_type ENUM(
    'story_idea',
    'movie_title',
    'climax',
    'dialogue',
    'screenplay',
    'character',
    'plot_twist',
    'scene',
    'concept',
    'flavour_blend',
    'anchor_script',
    'note'
  ) NOT NULL DEFAULT 'note',
  title VARCHAR(200) NOT NULL,
  industry VARCHAR(80) NULL,
  language VARCHAR(50) NULL,
  content MEDIUMTEXT NOT NULL,
  metadata_json JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
  INDEX idx_items_user (user_id),
  INDEX idx_items_project (project_id),
  INDEX idx_items_type (item_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Audition & Portfolio Profiles
CREATE TABLE IF NOT EXISTS portfolios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  display_name VARCHAR(140) NOT NULL,
  profession VARCHAR(100) NOT NULL,
  city VARCHAR(100) NULL,
  languages VARCHAR(200) NULL,
  industries VARCHAR(255) NULL,
  self_intro TEXT NULL,
  skills TEXT NULL,
  experience_summary TEXT NULL,
  showreel_url VARCHAR(500) NULL,
  headshot_url VARCHAR(500) NULL,
  sample_links_json JSON NULL,
  checklist_json JSON NULL,
  is_public TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_portfolios_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Career & Filmmaking Learning Progress
CREATE TABLE IF NOT EXISTS learning_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  item_key VARCHAR(120) NOT NULL,
  category ENUM('lesson', 'roadmap', 'department', 'anchoring', 'reality_show', 'portfolio') NOT NULL DEFAULT 'lesson',
  completed TINYINT(1) NOT NULL DEFAULT 1,
  notes TEXT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_item (user_id, item_key),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. AI Generation History (private per user)
CREATE TABLE IF NOT EXISTS ai_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  tool_type VARCHAR(60) NOT NULL,
  industry VARCHAR(80) NULL,
  language VARCHAR(50) NULL,
  prompt_summary VARCHAR(400) NULL,
  request_json JSON NULL,
  output_text MEDIUMTEXT NOT NULL,
  provider VARCHAR(40) NOT NULL DEFAULT 'builtin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_ai_history_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. AI Career Assistant Messages
CREATE TABLE IF NOT EXISTS assistant_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  session_id VARCHAR(100) NOT NULL,
  sender ENUM('user', 'assistant') NOT NULL,
  message TEXT NOT NULL,
  topic VARCHAR(80) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_assistant_session (session_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
