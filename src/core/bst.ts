import type { OperationResult, OperationStep, SerializedBSTNode } from '../types/bst';

class TreeNode {
  value: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;

  constructor(value: number) {
    this.value = value;
  }
}

export class BinarySearchTree {
  private root: TreeNode | null = null;
  private nodeCount = 0;

  insert(value: number): OperationResult {
    const steps: OperationStep[] = [];
    let comparisons = 0;

    if (!this.root) {
      this.root = new TreeNode(value);
      this.nodeCount += 1;
      steps.push({
        nodeValue: value,
        comparedWith: value,
        direction: 'inserted',
        message: `Árbol vacío: ${value} se inserta como raíz.`,
      });

      return {
        success: true,
        value,
        comparisons,
        steps,
      };
    }

    let current: TreeNode | null = this.root;

    while (current !== null) {
      comparisons += 1;

      if (value === current.value) {
        steps.push({
          nodeValue: value,
          comparedWith: current.value,
          direction: 'duplicate',
          message: `El valor ${value} ya existe en el árbol; no se insertan duplicados.`,
        });

        return {
          success: false,
          value,
          comparisons,
          steps,
        };
      }

      if (value < current.value) {
        steps.push({
          nodeValue: value,
          comparedWith: current.value,
          direction: 'left',
          message: `${value} < ${current.value}: avanzar hacia el subárbol izquierdo.`,
        });

        if (current.left === null) {
          current.left = new TreeNode(value);
          this.nodeCount += 1;
          steps.push({
            nodeValue: value,
            comparedWith: current.value,
            direction: 'inserted',
            message: `Espacio libre a la izquierda de ${current.value}: ${value} insertado.`,
          });

          return {
            success: true,
            value,
            comparisons,
            steps,
          };
        }

        current = current.left;
      } else {
        steps.push({
          nodeValue: value,
          comparedWith: current.value,
          direction: 'right',
          message: `${value} > ${current.value}: avanzar hacia el subárbol derecho.`,
        });

        if (current.right === null) {
          current.right = new TreeNode(value);
          this.nodeCount += 1;
          steps.push({
            nodeValue: value,
            comparedWith: current.value,
            direction: 'inserted',
            message: `Espacio libre a la derecha de ${current.value}: ${value} insertado.`,
          });

          return {
            success: true,
            value,
            comparisons,
            steps,
          };
        }

        current = current.right;
      }
    }

    return {
      success: false,
      value,
      comparisons,
      steps,
    };
  }

  getSize(): number {
    return this.nodeCount;
  }

  toSnapshot(): SerializedBSTNode | null {
    const serialize = (node: TreeNode | null): SerializedBSTNode | null => {
      if (!node) return null;
      return {
        value: node.value,
        left: serialize(node.left),
        right: serialize(node.right),
      };
    };

    return serialize(this.root);
  }
}