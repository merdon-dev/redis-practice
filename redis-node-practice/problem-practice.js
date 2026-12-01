console.log("hey");
const nums = [5, 15, 3, 7, 11, 6];
const target = 9;
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    console.log({ complement });

    if (map.has(complement)) {
      return [map.get(complement), i];
    }

    map.set(nums[i], i);
    console.log({ map });
  }
}
console.log(twoSum(nums, target));

var isAnagramBySort = function (s, t) {
  const anagramArrCheck = s.split("").sort().join("");
  const anagramArrCheck2 = t.split("").sort().join("");
  return anagramArrCheck === anagramArrCheck2;
};

var isAnagram = function (s, t) {
  if (s.length !== t.length) return false;

  const map = new Map();

  for (let i of s) {
    map.set(i, (map.get(i) || 0) + 1);
    console.log({ map });
  }
  for (let j of t) {
    if (!map.has(j) || map.get(j) === 0) return false;
    map.set(j, (map.get(j) || 0) - 1);
    console.log({ map });
  }
  return true;
};

console.log(isAnagram("anagram", "nagara"));

var groupAnagrams = function (strs) {
  const map = new Map();
  console.log(strs);

  for (const string of strs) {
    const sorted = string.split("").sort().join("");
    console.log({ sorted, string });
    map.set(sorted, [...(map.get(sorted) || []), string]);
    console.log({ before: map });
  }
  const retult = Array.from(map.values());
  console.log({ map, retult });
  return retult;
};

var groupAnagrams = function (strs) {
  const map = new Map();

  for (const string of strs) {
    const sorted = string.split("").sort().join("");

    if (!map.has(sorted)) {
      map.set(sorted, []);
    }

    map.get(sorted).push(string);
  }

  return Array.from(map.values());
};

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));

var topKFrequent = function (nums, k) {
  let frequency = {};

  for (const num of nums) {
    frequency[num] = frequency[num] ? (frequency[num] || 0) + 1 : 1;
  }
  const result = Object.entries(frequency);

  result.sort((a, b) => b[1] - a[1]);

  return result.slice(0, k).map(([num]) => Number(num));
};

console.log(topKFrequent([5, 5, 5, 2, 2, 8, 8, 8, 8], 2));

var topKFrequent = function (nums, k) {
  const frequency = {};

  for (const num of nums) {
    frequency[num] = frequency[num] ? (frequency[num] || 0) + 1 : 1;
  }

  const buckets = Array.from({ length: nums.length + 1 }, () => []);

  for (const [num, count] of Object.entries(frequency)) {
    buckets[count].push(Number(num));
  }
  const target = [];

  for (let i = buckets.length - 1; i >= 0; i--) {
    if (target.length === k) {
      return target;
    }

    for (const item of buckets[i]) {
      target.push(item);
      if (target.length === k) {
        return target;
      }
    }
  }
};
var topKFrequent = function (nums, k) {
  const frequencyMap = new Map();

  for (const num of nums) {
    frequencyMap.set(num, (frequencyMap.get(num) || 0) + 1);
  }

  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  console.log({ val: Array.from(frequencyMap) });

  for (const [num, count] of Array.from(frequencyMap)) {
    buckets[count].push(Number(num));
  }
  console.log({ buckets });

  const target = [];

  for (let i = buckets.length - 1; i >= 0; i--) {
    if (target.length === k) {
      return target;
    }

    for (const item of buckets[i]) {
      target.push(item);
      if (target.length === k) {
        return target;
      }
    }
  }
};

console.log(topKFrequent([4, 4, 4, 4, 6, 6, 6, 7, 7, 9], 2));

var longestConsecutive = function (nums) {
  const numSet = new Set(nums);

  let longest = 0;
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let length = 1;
      while (numSet.has(num + length)) {
        length++;
      }
      longest = Math.max(longest, length);
    }
  }
  return longest;
};

console.log(longestConsecutive([20, 21, 22, 5, 6, 100]));

var isPalindrome = function (s) {
  const optimized = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = optimized.length - 1;

  while (left < right) {
    if (optimized[left] !== optimized[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
};

var isPalindrome = function (s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    console.log({ test: !/[a-z0-9]/i.test(s[left]), leftVal: s[left] });
    console.log({ test: !/[a-z0-9]/i.test(s[right]), rightVal: s[right] });
    console.log("   ");

    if (!/[a-z0-9]/i.test(s[left])) {
      left++;
      continue;
    }
    if (!/[a-z0-9]/i.test(s[right])) {
      right--;
      continue;
    }

    // console.log({ left: s[left], right: s[right] });
    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }
  return true;
};
console.log(isPalindrome("A man, a plan, a canal: Panama"));

var twoSumII = function (numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      return [left, right];
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
};

console.log(twoSumII([-6, 4, 7, 11, 15], 9));

var removeDuplicates = function (nums) {
  const duplicate = new Set();

  for (const item of nums) {
    if (!duplicate.has(item)) {
      duplicate.add(item);
    }
  }
  const result = Array.from(duplicate);
  const k = nums.length - result.length;
  for (let i = 0; i < nums.length; i++) {
    if (isNaN(result[i])) {
      result.push("_");
    }
  }
  return `${k}, nums=[${result}] `;
};

var removeDuplicates = function (nums) {
  if (nums.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[slow] !== nums[fast]) {
      slow++;
      nums[slow] = nums[fast];
    }
  }
  return slow + 1;
};

console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]));

var moveZeroes = function (nums) {
  let x = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      [nums[x], nums[i]] = [nums[i], nums[x]];
      x++;
    }
  }
};

console.log(moveZeroes([0, 1, 0, 3, 12]));

var maxArea = function (height) {
  let left = 0;
  let right = height.length - 1;
  let maxArea = 0;

  while (left < right) {
    const width = right - left;

    const minHeight = Math.min(height[left], height[right]);

    const area = width * minHeight;

    maxArea = Math.max(maxArea, area);
    if (height[left] > height[right]) {
      right--;
    } else {
      left++;
    }
  }
  return maxArea;
};

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));

var maximumTastiness = function (price, k) {
  price.sort((a, b) => a - b);

  let left = 0;
  let right = price[price.length - 1] - price[0];
  let answer = 0;

  var canSelect = function (price, k, mid) {
    let count = 1;
    let lastSelected = price[0];

    for (let i = 1; i < price.length; i++) {
      if (price[i] - lastSelected >= mid) {
        count++;
        lastSelected = price[i];

        if (count >= k) {
          return true;
        }
      }
    }

    return false;
  };

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (canSelect(price, k, mid)) {
      answer = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return answer;
};

console.log(maximumTastiness([13, 5, 1, 8, 21, 2], 3));

var findMaxAverage = function (nums, k) {
  let sum = 0;
  let maxSum = sum;
  for (let i = 0; i < k; i++) {
    sum += nums[i];
  }
  maxSum = sum;
  for (let j = k; j < nums.length; j++) {
    sum = sum - nums[j - k] + nums[j];
    maxSum = Math.max(sum, maxSum);
  }
  return maxSum / k;
};
console.log(findMaxAverage([5], 1));

var lengthOfLongestSubstring = function (s) {
  let seen = new Set();
  let left = 0;
  let maxCount = 0;

  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    maxCount = Math.max(maxCount, right - left + 1);
  }

  return maxCount;
};

console.log(lengthOfLongestSubstring("abcdeehfs"));

var isValid = function (s) {
  const stack = [];

  const pairs = { ")": "(", "]": "[", "}": "{", ">": "<" };

  for (const char of s) {
    if (char === "(" || char === "[" || char === "{" || char === "<") {
      stack.push(char);
    } else {
      if (stack.length === 0) {
        return false;
      } else if (pairs[char]) {
        const last = stack.pop();

        if (last !== pairs[char]) {
          return false;
        }
      } else return false;
    }
  }
  return stack.length === 0;
};

console.log(isValid("({[]})")); // true
console.log(isValid("([)]")); // false
console.log(isValid("(((")); // false
console.log(isValid("))")); // false
console.log(isValid("")); // true

var nextGreaterElement = function (nums) {
  const stack = [];
  const result = Array(nums.length).fill(-1);

  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[i] > nums[stack[stack.length - 1]]) {
      const index = stack.pop();
      result[index] = nums[i];
    }
    stack.push(i);
  }
  return result;
};

console.log(nextGreaterElement([3, 1, 4, 2]));
console.log(nextGreaterElement([2, 1, 5, 3, 4]));

var nextSmallerElement = function (nums) {
  const stack = [];
  const result = Array(nums.length).fill(-1);

  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[i] < nums[stack[stack.length - 1]]) {
      const index = stack.pop();
      result[index] = nums[i];
    }
    stack.push(i);
  }
  return result;
};
console.log(nextSmallerElement([4, 2, 7, 1, 5]));

var previousSmallerElement = function (nums) {
  const stack = [];
  const result = Array(nums.length).fill(-1);

  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[stack[stack.length - 1]] >= nums[i]) {
      stack.pop();
    }

    if (stack.length > 0) {
      result[i] = nums[stack[stack.length - 1]];
    }

    stack.push(i);
  }

  return result;
};

console.log(previousSmallerElement([4, 5, 2, 10, 8]));

var previousGgreaterElement = function (nums) {
  const stack = [];
  const result = Array(nums.length).fill(-1);

  for (let i = 0; i < nums.length; i++) {
    while (stack.length > 0 && nums[stack[stack.length - 1]] <= nums[i]) {
      stack.pop();
    }

    if (stack.length > 0) {
      result[i] = nums[stack[stack.length - 1]];
    }

    stack.push(i);
  }

  return result;
};

console.log(previousGgreaterElement([4, 5, 2, 10, 8]));
console.log("stock span");

var stockSpan = function (prices) {
  const stack = [];
  const span = Array(prices.length).fill(1);

  for (let i = 0; i < prices.length; i++) {
    while (stack.length > 0 && prices[stack[stack.length - 1]] <= prices[i]) {
      const index = stack.pop();
      console.log({ index, stack });

      span[i] += span[index];
      console.log({ span });
    }

    stack.push(i);
  }

  return span;
};

console.log(stockSpan([100, 80, 60, 70, 60, 75, 85]));
// [1, 1, 1, 2, 1, 4, 6]

var nextGreaterElement = function (nums1, nums2) {
  const stack = [];
  const nextGreater = new Map();

  for (const num of nums2) {
    while (stack.length > 0 && num > stack[stack.length - 1]) {
      const removed = stack.pop();
      nextGreater.set(removed, num);
    }

    stack.push(num);
  }

  return nums1.map((num) => nextGreater.get(num) ?? -1);
};

console.log(nextGreaterElement([4, 1, 2], [1, 3, 4, 2]));

// [-1, 3, -1]
console.log("Daily Temprature");

var dailyTemperatures = function (temperatures) {
  const stack = [];
  const span = Array(temperatures.length).fill(0);

  for (let i = 0; i < temperatures.length; i++) {
    // if (i === temperatures.length - 1) {
    //   span[i] = 0;
    // }
    console.log({
      i,
      lastStack: stack.length - 1,
      lastStackVal: stack[stack.length - 1],
      lastTemp: temperatures[stack[stack.length - 1]],
      currentTemp: temperatures[i],
      condition: temperatures[stack[stack.length - 1]] <= temperatures[i],
      stack,
      temperatures,
    });

    while (
      stack.length > 0 &&
      temperatures[stack[stack.length - 1]] < temperatures[i]
    ) {
      const index = stack.pop();
      console.log({
        index,
        spanOfIndex: span[index],
        spanOfI: span[i],
        i,
        value: i - index,
      });

      span[index] = i - index;
      console.log({ span });
    }
    stack.push(i);
  }
  console.log({ stack, span }, "old");
  return span;
};

var dailyTemperatures = function (temperatures) {
  const stack = [];
  const result = Array(temperatures.length).fill(0);

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length > 0 &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const index = stack.pop();

      result[index] = i - index;
    }

    stack.push(i);
  }

  return result;
};

// [1, 1, 4, 2, 1, 1, 0, 0]

console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));

var largestRectangleArea = function (heights) {
  const stack = [];
  let maxArea = 0;

  // Extra iteration to process remaining bars
  for (let i = 0; i <= heights.length; i++) {
    const currentHeight = i === heights.length ? 0 : heights[i];

    while (
      stack.length > 0 &&
      currentHeight < heights[stack[stack.length - 1]]
    ) {
      const poppedIndex = stack.pop();
      const height = heights[poppedIndex];

      const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;

      const area = height * width;

      maxArea = Math.max(maxArea, area);
    }

    stack.push(i);
  }

  return maxArea;
};

console.log("ANSWER:", largestRectangleArea([2, 1, 5, 6, 2, 3]));
