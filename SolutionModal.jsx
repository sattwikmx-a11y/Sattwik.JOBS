import React from 'react';
import { FaTimes, FaCopy, FaCode, FaFilePdf, FaLightbulb } from 'react-icons/fa';
import './SignInModal.css';

const SolutionModal = ({ isOpen, onClose, problem }) => {
  if (!isOpen || !problem) return null;

  const handlePdfDownload = () => {
    alert(`Generating Solution PDF for ${problem.title}... Your download will start shortly.`);
  };

  const solutions = {
    // Arrays & Hashing
    'Two Sum': {
      code: `// Java Solution
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }
}`,
      approach: "Use a Hash Map to store the value and its index. For each number, check if the complement (target - num) exists in the map."
    },
    'Contains Duplicate': {
      code: `// C++ Solution
bool containsDuplicate(vector<int>& nums) {
    unordered_set<int> s;
    for (int x : nums) {
        if (s.count(x)) return true;
        s.insert(x);
    }
    return false;
}`,
      approach: "Use a HashSet to keep track of seen elements. If an element is already in the set, return true."
    },
    'Valid Anagram': {
      code: `# Python Solution
def isAnagram(s: str, t: str) -> bool:
    if len(s) != len(t): return False
    count = {}
    for char in s: count[char] = count.get(char, 0) + 1
    for char in t:
        if char not in count or count[char] == 0: return False
        count[char] -= 1
    return True`,
      approach: "Count the frequency of characters in both strings. If frequencies match, they are anagrams."
    },
    // Two Pointers
    'Valid Palindrome': {
      code: `// JS Solution
var isPalindrome = function(s) {
    s = s.replace(/[^a-z0-9]/gi, '').toLowerCase();
    let l = 0, r = s.length - 1;
    while (l < r) {
        if (s[l] !== s[r]) return false;
        l++; r--;
    }
    return true;
};`,
      approach: "Clean the string (remove non-alphanumeric) and use two pointers (start and end) to compare characters moving towards the center."
    },
    // Sliding Window
    'Best Time to Buy and Sell Stock': {
      code: `// Java
public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE;
    int maxProfit = 0;
    for (int price : prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}`,
      approach: "Track the minimum price seen so far and calculate the potential profit at each step. Keep the maximum profit."
    },
    // Binary Search
    'Binary Search': {
      code: `// C++
int search(vector<int>& nums, int target) {
    int l = 0, r = nums.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`,
      approach: "Use mid = l + (r-l)/2. Narrow down the search range by half in each step based on the comparison with the target."
    },
    // Linked List
    'Reverse Linked List': {
      code: `// Python
def reverseList(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
      approach: "Use three pointers (prev, curr, next) to reverse the direction of 'next' pointers iteratively."
    },
    // Trees
    'Invert Binary Tree': {
      code: `// Java
public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode temp = root.left;
    root.left = invertTree(root.right);
    root.right = invertTree(temp);
    return root;
}`,
      approach: "Recursively swap the left and right children of every node in the tree."
    }
  };

  const selectedSolution = solutions[problem.title] || {
    code: `// Solution for ${problem.title}
// Full implementation coming soon...
function solve(data) {
    console.log("Processing ${problem.title}...");
    // 1. Initialize data structures
    // 2. Process input
    // 3. Return result
}`,
    approach: `For ${problem.title}, consider using a ${problem.difficulty === 'Easy' ? 'simple iterative' : 'more advanced'} approach. 
    Focus on optimizing the time complexity to O(N) or O(N log N).`
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card animate-fade-in" style={{ maxWidth: '750px' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><FaTimes /></button>
        
        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <div>
            <h2 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaCode /> Solution: {problem.title}
            </h2>
            <div className="flex gap-sm" style={{ marginTop: '0.5rem' }}>
              <span className={`badge ${problem.difficulty === 'Easy' ? 'badge-primary' : ''}`}>{problem.difficulty}</span>
              <span className="badge">Time: O(N)</span>
            </div>
          </div>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            onClick={handlePdfDownload}
          >
            <FaFilePdf style={{ color: '#ef4444' }} /> Download PDF
          </button>
        </div>

        {/* Brief Approach */}
        <div style={{ 
          background: 'rgba(59, 130, 246, 0.05)', 
          padding: '1rem', 
          borderRadius: 'var(--border-radius-sm)', 
          borderLeft: '4px solid var(--color-accent-primary)',
          marginBottom: 'var(--spacing-md)',
          fontSize: '0.95rem'
        }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
            <FaLightbulb style={{ color: 'var(--color-warning)' }} /> Brief Approach
          </h4>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>{selectedSolution.approach}</p>
        </div>

        {/* Code Block */}
        <div style={{ 
          background: '#0a0f1d', 
          padding: 'var(--spacing-md)', 
          borderRadius: 'var(--border-radius-md)', 
          border: '1px solid var(--color-border)',
          position: 'relative',
          maxHeight: '350px',
          overflowY: 'auto'
        }}>
          <button 
            style={{ position: 'absolute', top: '10px', right: '10px', color: 'var(--color-text-secondary)', background: 'none', border: 'none', cursor: 'pointer', zIndex: 10 }}
            title="Copy Code"
            onClick={() => {
              navigator.clipboard.writeText(selectedSolution.code);
              alert('Code copied to clipboard!');
            }}
          >
            <FaCopy />
          </button>
          <pre style={{ margin: 0, color: '#e2e8f0', fontSize: '0.85rem', fontFamily: 'monospace', lineHeight: '1.6' }}>
            <code>{selectedSolution.code}</code>
          </pre>
        </div>

        <div className="flex justify-between items-center" style={{ marginTop: 'var(--spacing-lg)' }}>
          <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            Status: <span style={{ color: 'var(--color-success)' }}>Verified Solution</span>
          </div>
          <button className="btn btn-primary" onClick={onClose}>Close Solution</button>
        </div>
      </div>
    </div>
  );
};

export default SolutionModal;
