
/**
 * API Gateway - Provides unified API access for plugins and components
 */

import { IAPIGateway } from '../interfaces';

export class APIGateway implements IAPIGateway {
  private methods: Map<string, Function> = new Map();
  private namespaces: Map<string, Set<string>> = new Map();
  private middleware: Array<(method: string, ...args: any[]) => any> = [];

  registerMethod(name: string, method: Function): void {
    if (method === null || method === undefined) {
      this.methods.delete(name);
      this.removeFromNamespace(name);
      return;
    }

    // Validate method name
    if (!this.validateMethodName(name)) {
      throw new Error(`Invalid method name: ${name}`);
    }

    this.methods.set(name, method);
    this.addToNamespace(name);
  }

  callMethod(name: string, ...args: any[]): any {
    const method = this.methods.get(name);
    if (!method) {
      throw new Error(`Method '${name}' not found`);
    }

    // Apply middleware
    let result = method;
    for (const middleware of this.middleware) {
      result = middleware(name, ...args);
    }

    return result.apply(null, args);
  }

  hasMethod(name: string): boolean {
    return this.methods.has(name);
  }

  getMethods(): string[] {
    return Array.from(this.methods.keys());
  }

  private validateMethodName(name: string): boolean {
    // Basic validation - can be enhanced
    return /^[a-zA-Z][a-zA-Z0-9_.]*$/.test(name);
  }

  private addToNamespace(name: string): void {
    const parts = name.split('.');
    if (parts.length > 1) {
      const namespace = parts[0];
      if (!this.namespaces.has(namespace)) {
        this.namespaces.set(namespace, new Set());
      }
      this.namespaces.get(namespace)!.add(name);
    }
  }

  private removeFromNamespace(name: string): void {
    const parts = name.split('.');
    if (parts.length > 1) {
      const namespace = parts[0];
      const namespaceMethods = this.namespaces.get(namespace);
      if (namespaceMethods) {
        namespaceMethods.delete(name);
        if (namespaceMethods.size === 0) {
          this.namespaces.delete(namespace);
        }
      }
    }
  }

  // Namespace management
  getNamespaces(): string[] {
    return Array.from(this.namespaces.keys());
  }

  getNamespaceMethods(namespace: string): string[] {
    const methods = this.namespaces.get(namespace);
    return methods ? Array.from(methods) : [];
  }

  hasNamespace(namespace: string): boolean {
    return this.namespaces.has(namespace);
  }

  removeNamespace(namespace: string): void {
    const methods = this.namespaces.get(namespace);
    if (methods) {
      methods.forEach(methodName => {
        this.methods.delete(methodName);
      });
      this.namespaces.delete(namespace);
    }
  }

  // Method introspection
  getMethodSignature(name: string): string {
    const method = this.methods.get(name);
    if (!method) {
      return '';
    }
    
    // Basic signature extraction
    const methodString = method.toString();
    const match = methodString.match(/^function[^(]*\(([^)]*)\)/);
    return match ? match[1] : '';
  }

  getMethodDocumentation(name: string): string {
    // This could be enhanced to parse JSDoc comments
    const method = this.methods.get(name);
    if (!method) {
      return '';
    }
    
    // Simple documentation extraction
    const methodString = method.toString();
    const docMatch = methodString.match(/\/\*\*([\s\S]*?)\*\//);
    return docMatch ? docMatch[1].trim() : '';
  }

  // Middleware support
  use(middleware: (method: string, ...args: any[]) => any): void {
    this.middleware.push(middleware);
  }

  removeMiddleware(middleware: (method: string, ...args: any[]) => any): void {
    const index = this.middleware.indexOf(middleware);
    if (index > -1) {
      this.middleware.splice(index, 1);
    }
  }

  clearMiddleware(): void {
    this.middleware = [];
  }

  // Method aliases
  createAlias(alias: string, originalMethod: string): void {
    if (!this.methods.has(originalMethod)) {
      throw new Error(`Original method '${originalMethod}' not found`);
    }
    
    const method = this.methods.get(originalMethod)!;
    this.registerMethod(alias, method);
  }

  removeAlias(alias: string): void {
    this.methods.delete(alias);
    this.removeFromNamespace(alias);
  }

  // Method chaining
  chain(...methodNames: string[]): Function {
    const methods = methodNames.map(name => {
      const method = this.methods.get(name);
      if (!method) {
        throw new Error(`Method '${name}' not found`);
      }
      return method;
    });

    return (...args: any[]) => {
      return methods.reduce((result, method) => {
        return Array.isArray(result) ? method(...result) : method(result);
      }, args);
    };
  }

  // Method validation
  validateMethodCall(name: string, args: any[]): boolean {
    const method = this.methods.get(name);
    if (!method) {
      return false;
    }

    // Basic validation - can be enhanced with parameter validation
    const signature = this.getMethodSignature(name);
    const expectedArgs = signature ? signature.split(',').length : 0;
    
    return args.length >= expectedArgs;
  }

  // Method statistics
  getMethodStats(): {
    totalMethods: number;
    totalNamespaces: number;
    methodsByNamespace: Record<string, number>;
  } {
    const methodsByNamespace: Record<string, number> = {};
    
    this.namespaces.forEach((methods, namespace) => {
      methodsByNamespace[namespace] = methods.size;
    });

    return {
      totalMethods: this.methods.size,
      totalNamespaces: this.namespaces.size,
      methodsByNamespace
    };
  }

  // API versioning
  createVersion(version: string): APIGateway {
    const versionedGateway = new APIGateway();
    
    // Copy all methods with version prefix
    this.methods.forEach((method, name) => {
      versionedGateway.registerMethod(`${version}.${name}`, method);
    });
    
    return versionedGateway;
  }

  // Method deprecation
  deprecateMethod(name: string, alternative?: string): void {
    const method = this.methods.get(name);
    if (!method) {
      return;
    }

    const deprecatedMethod = (...args: any[]) => {
      console.warn(`Method '${name}' is deprecated${alternative ? `. Use '${alternative}' instead` : ''}`);
      return method(...args);
    };

    this.registerMethod(name, deprecatedMethod);
  }

  // Method permission system
  setMethodPermission(name: string, permission: string): void {
    // This could be extended with a proper permission system
    const method = this.methods.get(name);
    if (!method) {
      return;
    }

    const permissionWrapper = (...args: any[]) => {
      // Check permission (simplified for now)
      if (!this.checkPermission(permission)) {
        throw new Error(`Permission denied for method '${name}'`);
      }
      return method(...args);
    };

    this.registerMethod(name, permissionWrapper);
  }

  private checkPermission(permission: string): boolean {
    // Simplified permission check - can be enhanced
    return true;
  }

  // Method caching
  cacheMethod(name: string, ttl: number = 5000): void {
    const method = this.methods.get(name);
    if (!method) {
      return;
    }

    const cache = new Map<string, { value: any; timestamp: number }>();

    const cachedMethod = (...args: any[]) => {
      const key = JSON.stringify(args);
      const now = Date.now();
      
      if (cache.has(key)) {
        const cached = cache.get(key)!;
        if (now - cached.timestamp < ttl) {
          return cached.value;
        }
      }

      const result = method(...args);
      cache.set(key, { value: result, timestamp: now });
      return result;
    };

    this.registerMethod(name, cachedMethod);
  }

  // Cleanup
  clear(): void {
    this.methods.clear();
    this.namespaces.clear();
    this.middleware = [];
  }

  // Debug utilities
  dumpMethods(): void {
    console.log('=== API Methods Dump ===');
    console.log('Namespaces:');
    this.namespaces.forEach((methods, namespace) => {
      console.log(`  ${namespace}: ${methods.size} methods`);
      methods.forEach(method => {
        console.log(`    - ${method}`);
      });
    });
    
    console.log('Global Methods:');
    this.methods.forEach((method, name) => {
      if (!name.includes('.')) {
        console.log(`  - ${name}`);
      }
    });
  }
}
