import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Explanation {
  explanationId: string;
  title: string;
  summary: string;
  codeSnippet: string;
  mdFile: string;
  tags?: string[];
}

export interface Topic {
  topicId: string;
  topicName: string;
  explanations: Explanation[];
}

export interface Category {
  categoryId: string;
  categoryName: string;
  topics: Topic[];
}

export interface ContentIndex {
  content: Category[];
}

@Injectable({
  providedIn: 'root'
})
export class ContentIndexService {
  private indexUrl = 'assets/content/index.json';
  private contentBaseUrl = 'assets/content/';

  constructor(private http: HttpClient) {}

  getIndex(): Observable<ContentIndex> {
    return this.http.get<ContentIndex>(this.indexUrl);
  }

  getCategories(): Observable<Category[]> {
    return this.getIndex().pipe(
      map(index => index.content)
    );
  }

  getCategory(categoryId: string): Observable<Category | undefined> {
    return this.getIndex().pipe(
      map(index => index.content.find(c => c.categoryId === categoryId))
    );
  }

  getTopic(categoryId: string, topicId: string): Observable<Topic | undefined> {
    return this.getCategory(categoryId).pipe(
      map(category => category?.topics.find(t => t.topicId === topicId))
    );
  }

  getExplanation(categoryId: string, topicId: string, explanationId: string): Observable<Explanation | undefined> {
    return this.getTopic(categoryId, topicId).pipe(
      map(topic => topic?.explanations.find(e => e.explanationId === explanationId))
    );
  }

  getExplanationContent(mdFile: string): Observable<string> {
    const url = `${this.contentBaseUrl}${mdFile}`;
    return this.http.get(url, { responseType: 'text' });
  }

  searchByTag(tag: string): Observable<{ category: Category, topic: Topic, explanation: Explanation }[]> {
    return this.getIndex().pipe(
      map(index => {
        const results: { category: Category, topic: Topic, explanation: Explanation }[] = [];

        index.content.forEach(category => {
          category.topics.forEach(topic => {
            topic.explanations.forEach(explanation => {
              if (explanation.tags?.includes(tag)) {
                results.push({ category, topic, explanation });
              }
            });
          });
        });

        return results;
      })
    );
  }

  searchByKeyword(keyword: string): Observable<{ category: Category, topic: Topic, explanation: Explanation }[]> {
    return this.getIndex().pipe(
      map(index => {
        const results: { category: Category, topic: Topic, explanation: Explanation }[] = [];
        const lowerKeyword = keyword.toLowerCase();

        index.content.forEach(category => {
          category.topics.forEach(topic => {
            topic.explanations.forEach(explanation => {
              const searchableText = `${explanation.title} ${explanation.summary} ${explanation.codeSnippet}`.toLowerCase();
              if (searchableText.includes(lowerKeyword)) {
                results.push({ category, topic, explanation });
              }
            });
          });
        });

        return results;
      })
    );
  }
}
