class ArrayBinaryTree:
    def __init__(self, capacity=100):
        self.tree = [None] * capacity  # Raiz no índice 0

    def add_root(self, key):
        self.tree[0] = key

    def add_left(self, index, key):
        self.tree[2 * index + 1] = key

    def add_right(self, index, key):
        self.tree[2 * index + 2] = key

    # Exemplo de Inorder para Array (mesmas funções da Linked)
    def inorder(self, index=0):
        if index < len(self.tree) and self.tree[index] is not None:
            self.inorder(2 * index + 1) # Esquerda
            print(self.tree[index], end=' ')
            self.inorder(2 * index + 2) # Direita