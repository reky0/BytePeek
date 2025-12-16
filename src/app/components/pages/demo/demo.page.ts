import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonReorder, IonRow, IonCol, IonRouterOutlet } from '@ionic/angular/standalone';
import { TitleComponent } from "../../atoms/title/title.component";
import { TextComponent } from "../../atoms/text/text.component";
import { CodeBlockComponent } from "../../molecules/code-block/code-block.component";
import { CardComponent } from '../../atoms/card/card.component';
import { IconCardComponent } from "../../molecules/icon-card/icon-card.component";
import { ExplanationCardComponent } from "../../molecules/explanation-card/explanation-card.component";

@Component({
  selector: 'bp-demo',
  templateUrl: './demo.page.html',
  styleUrls: ['./demo.page.scss'],
  standalone: true,
  imports: [IonRouterOutlet, IonRow, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, TitleComponent, TextComponent, CodeBlockComponent, IonGrid, IonCol, CardComponent, IconCardComponent, ExplanationCardComponent]
})
export class DemoPage implements OnInit {
  pythonCode = `# BytePeek - Code Analysis Platform
"""
A comprehensive Python example showcasing all syntax highlighting features
"""

import os
import json
from typing import List, Dict, Optional
from datetime import datetime
from dataclasses import dataclass


@dataclass
class CodeSnippet:
    """Represents a code snippet with metadata"""
    id: int
    language: str = "python"
    content: str = ""
    created_at: Optional[datetime] = None
    tags: List[str] = None


class CodeAnalyzer:
    """Main analyzer class for code snippets"""

    def __init__(self, config_path: str = "./config.json"):
        self.config_path = config_path
        self.snippets: Dict[int, CodeSnippet] = {}
        self.load_config()

    def load_config(self) -> None:
        """Load configuration from JSON file"""
        try:
            with open(self.config_path, 'r') as f:
                config = json.load(f)
                print(f"Loaded config: {config}")
        except FileNotFoundError:
            print(f"Config file not found: {self.config_path}")

    def add_snippet(self, snippet: CodeSnippet) -> bool:
        """Add a new code snippet to the analyzer"""
        if snippet.id in self.snippets:
            return False

        self.snippets[snippet.id] = snippet
        return True

    def analyze(self, snippet_id: int) -> Dict[str, any]:
        """Analyze a code snippet and return metrics"""
        snippet = self.snippets.get(snippet_id)

        if not snippet:
            raise ValueError(f"Snippet {snippet_id} not found")

        lines = snippet.content.split('\\n')
        words = len(' '.join(lines).split())

        return {
            'snippet_id': snippet_id,
            'language': snippet.language,
            'line_count': len(lines),
            'word_count': words,
            'char_count': len(snippet.content),
            'timestamp': datetime.now().isoformat()
        }


def main() -> None:
    """Main entry point for the application"""
    analyzer = CodeAnalyzer()

    # Create sample snippets
    snippet1 = CodeSnippet(
        id=1,
        language="typescript",
        content="const greeting: string = 'Hello, World!';",
        tags=["typescript", "greeting"]
    )

    snippet2 = CodeSnippet(
        id=2,
        language="python",
        content="print('Hello, BytePeek!')",
        tags=["python", "simple"]
    )

    # Add snippets
    analyzer.add_snippet(snippet1)
    analyzer.add_snippet(snippet2)

    # Analyze and display results
    for snippet_id in analyzer.snippets:
        try:
            metrics = analyzer.analyze(snippet_id)
            print(f"Metrics for snippet {snippet_id}: {metrics}")
        except ValueError as e:
            print(f"Error: {e}")


if __name__ == "__main__":
    main()`;

  javascriptCode = `// BytePeek API Service - Error handling showcase
// This code demonstrates exception patterns and error states

class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

class APIError extends Error {
  constructor(statusCode, message) {
    super(\`[ERROR \${statusCode}] \${message}\`);
    this.name = 'APIError';
    this.statusCode = statusCode;
  }
}

async function processSnippet(snippet) {
  // Pattern matching for invalid inputs
  const invalidPattern = /[<>\"']/g;

  if (invalidPattern.test(snippet.code)) {
    throw new ValidationError(
      'Code contains invalid characters',
      'code'
    );
  }

  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      body: JSON.stringify(snippet)
    });

    if (!response.ok) {
      // Throw error with status code
      throw new APIError(
        response.status,
        \`Server error: \${response.statusText}\`
      );
    }

    return await response.json();

  } catch (error) {
    if (error instanceof ValidationError) {
      console.error(\`Validation failed on field: \${error.field}\`);
    } else if (error instanceof APIError) {
      console.error(\`API Error \${error.statusCode}: \${error.message}\`);
    } else {
      console.error('Unexpected error:', error);
    }
    throw error;
  }
}

// Usage with error boundaries
try {
  await processSnippet({ code: 'valid code' });
} catch (ValidationError | APIError) {
  console.warn('Processing failed');
} catch (error) {
  console.error('Critical failure');
}`;

  cssCode = `/* BytePeek Theme Stylesheet */
/* Showcasing CSS selectors and pseudo-classes */

:root {
  --primary-color: #17a2b8;
  --danger-color: #ef4444;
  --success-color: #10b981;
  --warning-color: #f59e0b;
}

/* Base styles */
body {
  font-family: 'Nunito', sans-serif;
  background-color: #1a252f;
  color: #f8f9fa;
}

/* Typography */
h1, h2, h3 {
  font-weight: 600;
  line-height: 1.2;
}

p {
  margin-bottom: 1rem;
}

/* Button styles with pseudo-classes */
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0);
}

.btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Pseudo-elements */
.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(135deg, rgba(23, 162, 184, 0.1), transparent);
}

.code-block::after {
  content: 'CODE';
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  font-size: 0.75rem;
  opacity: 0.5;
}

/* Advanced selectors */
input[type="text"]:focus {
  border-color: var(--primary-color);
  outline: none;
}

.list-item:nth-child(odd) {
  background-color: rgba(44, 62, 80, 0.5);
}

.list-item:first-child {
  border-top-left-radius: 0.5rem;
  border-top-right-radius: 0.5rem;
}

.list-item:last-child {
  border-bottom-left-radius: 0.5rem;
  border-bottom-right-radius: 0.5rem;
}

/* Complex selector chain */
.container > .row > .col:not(.hidden) {
  display: flex;
  flex-direction: column;
}

/* Media queries */
@media (max-width: 768px) {
  body {
    font-size: 14px;
  }

  .container {
    padding: 1rem;
  }
}`;

  sqlCode = `-- BytePeek Code Snippet Database Schema
-- SQL query examples and database operations

CREATE TABLE code_snippets (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  language VARCHAR(50) DEFAULT 'plaintext',
  content LONGTEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  user_id INT NOT NULL,
  is_public BOOLEAN DEFAULT false,
  views_count INT DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_language (language),
  INDEX idx_user_id (user_id)
);

CREATE TABLE code_reviews (
  id INT PRIMARY KEY AUTO_INCREMENT,
  snippet_id INT NOT NULL,
  reviewer_id INT NOT NULL,
  comment TEXT,
  rating INT CHECK (rating BETWEEN 1 AND 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (snippet_id) REFERENCES code_snippets(id),
  FOREIGN KEY (reviewer_id) REFERENCES users(id)
);

-- Complex query with JOINs and aggregations
SELECT
  cs.id,
  cs.title,
  cs.language,
  u.username,
  COUNT(DISTINCT cr.id) AS review_count,
  AVG(cr.rating) AS avg_rating,
  cs.views_count,
  cs.created_at
FROM code_snippets cs
INNER JOIN users u ON cs.user_id = u.id
LEFT JOIN code_reviews cr ON cs.id = cr.snippet_id
WHERE
  cs.is_public = true
  AND cs.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
  AND cs.language IN ('python', 'typescript', 'javascript')
GROUP BY cs.id, cs.title, u.username
HAVING AVG(cr.rating) >= 3.5
ORDER BY cs.views_count DESC
LIMIT 50;

-- Update query with conditions
UPDATE code_snippets
SET views_count = views_count + 1
WHERE id = 42
AND created_at > DATE_SUB(NOW(), INTERVAL 1 YEAR);

-- Delete with cascade
DELETE FROM code_snippets
WHERE user_id = (SELECT id FROM users WHERE username = 'inactive_user')
AND created_at < DATE_SUB(NOW(), INTERVAL 2 YEAR);

-- Transaction example
START TRANSACTION;

INSERT INTO code_reviews (snippet_id, reviewer_id, rating, comment)
VALUES (42, 5, 5, 'Excellent code!');

UPDATE code_snippets
SET updated_at = NOW()
WHERE id = 42;

COMMIT;`;

  constructor() { }

  ngOnInit() {
  }

}
