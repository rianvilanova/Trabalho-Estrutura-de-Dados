import sys

# Lista fornecida no PDF (100 números)
# Fontes: [135, 136, 137, 138, 139, 140, 141, 142, 143, 144]
INPUT_LIST = [
    12, 42, 83, 25, 67, 71, 3, 4, 94, 53,
    100, 48, 19, 61, 86, 33, 13, 43, 84, 28,
    81, 60, 6, 49, 40, 41, 38, 64, 44, 36,
    45, 27, 11, 89, 63, 39, 9, 58, 52, 17,
    88, 77, 26, 62, 30, 96, 56, 65, 98, 99,
    76, 73, 16, 95, 35, 87, 68, 69, 51, 92,
    37, 75, 90, 82, 8, 18, 23, 93, 57, 10,
    15, 97, 14, 29, 7, 24, 31, 59, 78, 85,
    5, 70, 55, 91, 47, 72, 2, 20, 34, 74,
    50, 66, 32, 22, 54, 79, 21, 1, 80, 46
]

class Sorter:
    def __init__(self):
        self.comparisons = 0
        self.swaps = 0

    def reset_metrics(self):
        self.comparisons = 0
        self.swaps = 0

    def print_results(self, name):
        print(f"{name:<15} | Testes: {self.comparisons:<6} | Trocas: {self.swaps}")

    # --- 1. Insertion Sort ---
    def insertion_sort(self, arr):
        self.reset_metrics()
        for i in range(1, len(arr)):
            key = arr[i]
            j = i - 1
            while j >= 0:
                self.comparisons += 1
                if key < arr[j]:
                    arr[j + 1] = arr[j]
                    self.swaps += 1 # Movimentação
                    j -= 1
                else:
                    break
            arr[j + 1] = key
            self.swaps += 1 # Inserção final
        self.print_results("Insertion Sort")

    # --- 2. Selection Sort ---
    def selection_sort(self, arr):
        self.reset_metrics()
        n = len(arr)
        for i in range(n):
            min_idx = i
            for j in range(i+1, n):
                self.comparisons += 1
                if arr[j] < arr[min_idx]:
                    min_idx = j
            # Troca
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
            self.swaps += 1
        self.print_results("Selection Sort")

    # --- 3. Bubble Sort ---
    def bubble_sort(self, arr):
        self.reset_metrics()
        n = len(arr)
        for i in range(n):
            for j in range(0, n-i-1):
                self.comparisons += 1
                if arr[j] > arr[j+1]:
                    arr[j], arr[j+1] = arr[j+1], arr[j]
                    self.swaps += 1
        self.print_results("Bubble Sort")

    # --- 4. Shell Sort ---
    def shell_sort(self, arr):
        self.reset_metrics()
        n = len(arr)
        gap = n // 2
        while gap > 0:
            for i in range(gap, n):
                temp = arr[i]
                j = i
                while j >= gap:
                    self.comparisons += 1
                    if arr[j - gap] > temp:
                        arr[j] = arr[j - gap]
                        self.swaps += 1
                        j -= gap
                    else:
                        break
                arr[j] = temp
                self.swaps += 1
            gap //= 2
        self.print_results("Shell Sort")

    # --- 5. Merge Sort ---
    def merge_sort_wrapper(self, arr):
        self.reset_metrics()
        self._merge_sort(arr)
        self.print_results("Merge Sort")

    def _merge_sort(self, arr):
        if len(arr) > 1:
            mid = len(arr) // 2
            L = arr[:mid]
            R = arr[mid:]

            self._merge_sort(L)
            self._merge_sort(R)

            i = j = k = 0
            while i < len(L) and j < len(R):
                self.comparisons += 1
                if L[i] < R[j]:
                    arr[k] = L[i]
                    i += 1
                else:
                    arr[k] = R[j]
                    j += 1
                self.swaps += 1 # Atribuição conta como troca/movimento
                k += 1

            while i < len(L):
                arr[k] = L[i]
                i += 1
                k += 1
                self.swaps += 1

            while j < len(R):
                arr[k] = R[j]
                j += 1
                k += 1
                self.swaps += 1

    # --- 6. Quick Sort ---
    def quick_sort_wrapper(self, arr):
        self.reset_metrics()
        self._quick_sort(arr, 0, len(arr)-1)
        self.print_results("Quick Sort")

    def _quick_sort(self, arr, low, high):
        if low < high:
            pi = self._partition(arr, low, high)
            self._quick_sort(arr, low, pi-1)
            self._quick_sort(arr, pi+1, high)

    def _partition(self, arr, low, high):
        pivot = arr[high]
        i = (low - 1)
        for j in range(low, high):
            self.comparisons += 1
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
                self.swaps += 1
        arr[i+1], arr[high] = arr[high], arr[i+1]
        self.swaps += 1
        return i+1

    # --- 7. Heap Sort ---
    def heap_sort(self, arr):
        self.reset_metrics()
        n = len(arr)

        # Build max heap
        for i in range(n // 2 - 1, -1, -1):
            self._heapify(arr, n, i)

        # Extract elements
        for i in range(n-1, 0, -1):
            arr[i], arr[0] = arr[0], arr[i]
            self.swaps += 1
            self._heapify(arr, i, 0)
        self.print_results("Heap Sort")

    def _heapify(self, arr, n, i):
        largest = i
        l = 2 * i + 1
        r = 2 * i + 2

        if l < n:
            self.comparisons += 1
            if arr[l] > arr[largest]:
                largest = l

        if r < n:
            self.comparisons += 1
            if arr[r] > arr[largest]:
                largest = r

        if largest != i:
            arr[i], arr[largest] = arr[largest], arr[i]
            self.swaps += 1
            self._heapify(arr, n, largest)

    # --- 8. Counting Sort ---
    def counting_sort(self, arr):
        self.reset_metrics()
        # Encontrar max para tamanho do array de contagem
        max_val = max(arr)
        count = [0] * (max_val + 1)
        output = [0] * len(arr)

        # Contagem
        for num in arr:
            count[num] += 1
            self.swaps += 1 # Acesso/Incremento

        # Acumular
        for i in range(1, len(count)):
            count[i] += count[i-1]

        # Construir array de saída
        i = len(arr) - 1
        while i >= 0:
            output[count[arr[i]] - 1] = arr[i]
            count[arr[i]] -= 1
            self.swaps += 1 # Movimentação para output
            i -= 1

        # Copiar de volta
        for i in range(len(arr)):
            arr[i] = output[i]
            self.swaps += 1
            
        # Nota: Counting sort não faz comparações de chaves (key comparisons)
        # mas mantivemos o contador zerado ou baixo para refletir a natureza O(n)
        self.print_results("Counting Sort")

# --- Execução ---
if __name__ == "__main__":
    sorter = Sorter()
    
    # Executa cada algoritmo com uma CÓPIA da lista original para não ordenar a entrada dos próximos
    sorter.insertion_sort(INPUT_LIST.copy())
    sorter.selection_sort(INPUT_LIST.copy())
    sorter.bubble_sort(INPUT_LIST.copy())
    sorter.shell_sort(INPUT_LIST.copy())
    sorter.merge_sort_wrapper(INPUT_LIST.copy())
    sorter.quick_sort_wrapper(INPUT_LIST.copy())
    sorter.heap_sort(INPUT_LIST.copy())
    sorter.counting_sort(INPUT_LIST.copy())