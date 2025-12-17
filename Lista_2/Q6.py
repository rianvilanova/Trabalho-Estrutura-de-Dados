def print_paths(node, path=[]):
    if not node: return
    path.append(node.val)
    
    if not node.left and not node.right: # É folha
        print('->'.join(map(str, path)))
    else:
        print_paths(node.left, list(path))
        print_paths(node.right, list(path))