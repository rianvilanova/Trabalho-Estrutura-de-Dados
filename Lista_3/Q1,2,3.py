class Node:
    def __init__(self, key, val=None, color='RED'):
        self.key = key
        self.val = val
        self.left = None
        self.right = None
        self.height = 1        # Para AVL
        self.color = color     # Para Red-Black (True/RED, False/BLACK)
        self.parent = None     # Útil para RB

# --- Exercício 1: Árvore Binária de Busca (BST) ---
class TreeMap:
    def __init__(self):
        self.root = None

    def insert(self, key):
        if not self.root:
            self.root = Node(key)
        else:
            self._insert(self.root, key)

    def _insert(self, node, key):
        if key < node.key:
            if node.left: self._insert(node.left, key)
            else: node.left = Node(key)
        else:
            if node.right: self._insert(node.right, key)
            else: node.right = Node(key)

    # Função auxiliar para imprimir (usada no Ex 4)
    def display(self, node, level=0, prefix="Root: "):
        if node:
            print(" " * (level * 4) + prefix + str(node.key))
            self.display(node.left, level + 1, "L--- ")
            self.display(node.right, level + 1, "R--- ")

# --- Exercício 2: Árvore AVL ---
class AVLTreeMap(TreeMap):
    def get_height(self, node):
        return node.height if node else 0

    def get_balance(self, node):
        return self.get_height(node.left) - self.get_height(node.right)

    def right_rotate(self, y):
        x = y.left
        T2 = x.right
        x.right = y
        y.left = T2
        y.height = 1 + max(self.get_height(y.left), self.get_height(y.right))
        x.height = 1 + max(self.get_height(x.left), self.get_height(x.right))
        return x

    def left_rotate(self, x):
        y = x.right
        T2 = y.left
        y.left = x
        x.right = T2
        x.height = 1 + max(self.get_height(x.left), self.get_height(x.right))
        y.height = 1 + max(self.get_height(y.left), self.get_height(y.right))
        return y

    def insert(self, key):
        self.root = self._insert_avl(self.root, key)

    def _insert_avl(self, node, key):
        if not node: return Node(key)
        
        if key < node.key: node.left = self._insert_avl(node.left, key)
        else: node.right = self._insert_avl(node.right, key)

        node.height = 1 + max(self.get_height(node.left), self.get_height(node.right))
        balance = self.get_balance(node)

        # Casos de Rotação
        if balance > 1 and key < node.left.key:       return self.right_rotate(node)
        if balance < -1 and key > node.right.key:     return self.left_rotate(node)
        if balance > 1 and key > node.left.key:
            node.left = self.left_rotate(node.left)
            return self.right_rotate(node)
        if balance < -1 and key < node.right.key:
            node.right = self.right_rotate(node.right)
            return self.left_rotate(node)
        return node

# --- Exercício 3: Árvore Rubro-Negra (Esqueleto da Lógica) ---
# Nota: Implementação completa de RB é extensa. Abaixo a lógica de inserção.
class RedBlackTreeMap(TreeMap):
    def insert(self, key):
        new_node = Node(key, color='RED')
        # ... lógica padrão de inserção de BST com ponteiros para pai ...
        # self.fix_insert(new_node)
    
    def fix_insert(self, k):
        # Enquanto pai é VERMELHO (conflito)
        while k.parent and k.parent.color == 'RED':
            if k.parent == k.parent.parent.left: # Pai na esquerda
                uncle = k.parent.parent.right
                if uncle and uncle.color == 'RED': # Caso 1: Tio Vermelho
                    k.parent.color = 'BLACK'
                    uncle.color = 'BLACK'
                    k.parent.parent.color = 'RED'
                    k = k.parent.parent
                else: 
                    if k == k.parent.right: # Caso 2: Tio Preto, LR
                        k = k.parent
                        self.left_rotate(k)
                    # Caso 3: Tio Preto, LL
                    k.parent.color = 'BLACK'
                    k.parent.parent.color = 'RED'
                    self.right_rotate(k.parent.parent)
            else: # Simétrico (Pai na direita)
                # ... lógica espelhada ...
                pass
        self.root.color = 'BLACK'