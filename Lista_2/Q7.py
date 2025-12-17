def find_ancestors(root, target):
    if not root: return False
    if root.val == target: return True # Encontrou o alvo

    # Se o alvo está na esquerda ou direita, este nó é um ancestral
    if find_ancestors(root.left, target) or find_ancestors(root.right, target):
        print(root.val, end=' ')
        return True
    return False