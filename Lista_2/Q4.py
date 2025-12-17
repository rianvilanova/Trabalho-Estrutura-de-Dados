def are_identical(root1, root2):
    # Se ambos são vazios, são idênticos
    if not root1 and not root2:
        return True
    # Se ambos não são vazios, compara valores e subárvores recursivamente
    if root1 and root2:
        return (root1.val == root2.val and
                are_identical(root1.left, root2.left) and
                are_identical(root1.right, root2.right))
    return False