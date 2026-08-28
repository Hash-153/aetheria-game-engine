/**
 * Trie.ts
 * Prefix Tree for command-line auto-completion, inventory search, and spell dictionary lookup.
 */

class TrieNode<T> {
  public children = new Map<string, TrieNode<T>>();
  public isEndOfWord: boolean = false;
  public value?: T;
}

export class Trie<T = boolean> {
  private root = new TrieNode<T>();
  private _wordCount: number = 0;

  public insert(word: string, value?: T): void {
    let node = this.root;
    const lower = word.toLowerCase();

    for (let i = 0; i < lower.length; i++) {
      const char = lower[i];
      let child = node.children.get(char);
      if (!child) {
        child = new TrieNode<T>();
        node.children.set(char, child);
      }
      node = child;
    }

    if (!node.isEndOfWord) {
      this._wordCount++;
    }
    node.isEndOfWord = true;
    node.value = value;
  }

  public search(word: string): T | undefined {
    let node = this.root;
    const lower = word.toLowerCase();

    for (let i = 0; i < lower.length; i++) {
      const child = node.children.get(lower[i]);
      if (!child) return undefined;
      node = child;
    }

    return node.isEndOfWord ? (node.value ?? (true as any)) : undefined;
  }

  public startsWith(prefix: string): boolean {
    let node = this.root;
    const lower = prefix.toLowerCase();

    for (let i = 0; i < lower.length; i++) {
      const child = node.children.get(lower[i]);
      if (!child) return false;
      node = child;
    }

    return true;
  }

  /** Finds all words matching prefix for autocomplete */
  public findWordsWithPrefix(prefix: string, maxResults: number = 10): string[] {
    let node = this.root;
    const lower = prefix.toLowerCase();

    for (let i = 0; i < lower.length; i++) {
      const child = node.children.get(lower[i]);
      if (!child) return [];
      node = child;
    }

    const results: string[] = [];
    this.collectWords(node, lower, results, maxResults);
    return results;
  }

  private collectWords(node: TrieNode<T>, currentPrefix: string, results: string[], maxResults: number): void {
    if (results.length >= maxResults) return;

    if (node.isEndOfWord) {
      results.push(currentPrefix);
    }

    for (const [char, child] of node.children) {
      this.collectWords(child, currentPrefix + char, results, maxResults);
      if (results.length >= maxResults) return;
    }
  }

  public get wordCount(): number {
    return this._wordCount;
  }
}
