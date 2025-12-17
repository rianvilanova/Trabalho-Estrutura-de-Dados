def sum_values(node):
    if not node: return 0
    return sum_values(node.left) + sum_values(node.right) + node.val

def is_sum_tree(node):
    # Árvore vazia ou folha é considerada válida (base da recursão)
    if not node or (not node.left and not node.right):
        return True

    left_sum = sum_values(node.left)
    right_sum = sum_values(node.right)

    # Verifica condição: valor do nó == soma das subárvores E recursão nos filhos
    if node.val == left_sum + right_sum:
        return is_sum_tree(node.left) and is_sum_tree(node.right)
    return False