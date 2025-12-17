def to_sum_tree(node):
    if not node: return 0
    
    # Armazena valor antigo para retornar ao pai
    old_val = node.val 
    
    # Recursivamente atualiza filhos e pega a soma deles
    node.val = to_sum_tree(node.left) + to_sum_tree(node.right)
    
    # Retorna soma total (valor antigo + novos valores das subárvores)
    return node.val + old_val