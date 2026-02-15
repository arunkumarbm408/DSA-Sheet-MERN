const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Chapter = require("./src/models/Chapter");
const connectDB = require("./src/config/db");

dotenv.config();

const seedData = [
    {
        title: "Arrays",
        topics: [
            {
                title: "Introduction",
                problems: [
                    {
                        title: "Max and Min Element",
                        youtubeLink: "https://www.youtube.com/watch?v=E2GDKc2bgwM",
                        practiceLink: "https://www.geeksforgeeks.org/maximum-and-minimum-in-an-array/",
                        articleLink: "https://www.geeksforgeeks.org/maximum-and-minimum-in-an-array/",
                        difficulty: "Easy",
                    },
                    {
                        title: "Reverse the Array",
                        youtubeLink: "https://www.youtube.com/watch?v=dYkLWd9C2CA",
                        practiceLink: "https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/",
                        articleLink: "https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/",
                        difficulty: "Easy",
                    },
                ],
            },
            {
                title: "Standard Problems",
                problems: [
                    {
                        title: "Maximum Subarray Sum (Kadane's Algorithm)",
                        youtubeLink: "https://www.youtube.com/watch?v=w_KEocd__20",
                        practiceLink: "https://leetcode.com/problems/maximum-subarray/",
                        articleLink: "https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/",
                        difficulty: "Medium",
                    },
                    {
                        title: "Contains Duplicate",
                        youtubeLink: "https://www.youtube.com/watch?v=3OamzN90kPg",
                        practiceLink: "https://leetcode.com/problems/contains-duplicate/",
                        articleLink: "https://www.geeksforgeeks.org/check-given-array-contains-duplicate-elements-within-k-distance/",
                        difficulty: "Easy",
                    },
                    {
                        title: "Chocolate Distribution Problem",
                        youtubeLink: "https://www.youtube.com/watch?v=50iA9KbdQgI",
                        practiceLink: "https://www.geeksforgeeks.org/chocolate-distribution-problem/",
                        articleLink: "https://www.geeksforgeeks.org/chocolate-distribution-problem/",
                        difficulty: "Easy",
                    },
                ],
            },
        ],
    },
    {
        title: "Strings",
        topics: [
            {
                title: "Basic String Problems",
                problems: [
                    {
                        title: "Valid Anagram",
                        youtubeLink: "https://www.youtube.com/watch?v=9UtInBqnCgA",
                        practiceLink: "https://leetcode.com/problems/valid-anagram/",
                        articleLink: "https://www.geeksforgeeks.org/check-whether-two-strings-are-anagram-of-each-other/",
                        difficulty: "Easy",
                    },
                    {
                        title: "Valid Palindrome",
                        youtubeLink: "https://www.youtube.com/watch?v=jJXJ16kPFWg",
                        practiceLink: "https://leetcode.com/problems/valid-palindrome/",
                        articleLink: "https://www.geeksforgeeks.org/check-if-a-string-is-a-valid-shuffle-of-two-distinct-strings/",
                        difficulty: "Easy",
                    },
                ],
            },
            {
                title: "Advanced String Problems",
                problems: [
                    {
                        title: "Longest Palindromic Substring",
                        youtubeLink: "https://www.youtube.com/watch?v=UflHuQj6MVA",
                        practiceLink: "https://leetcode.com/problems/longest-palindromic-substring/",
                        articleLink: "https://www.geeksforgeeks.org/longest-palindrome-substring-set-1/",
                        difficulty: "Medium",
                    },
                    {
                        title: "Longest Substring Without Repeating Characters",
                        youtubeLink: "https://www.youtube.com/watch?v=qtVh-XEpsJo",
                        practiceLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
                        articleLink: "https://www.geeksforgeeks.org/length-of-the-longest-substring-without-repeating-characters/",
                        difficulty: "Medium",
                    },
                ],
            },
        ],
    },
    {
        title: "2D Arrays",
        topics: [
            {
                title: "Matrix Problems",
                problems: [
                    {
                        title: "Spiral Matrix",
                        youtubeLink: "https://www.youtube.com/watch?v=3jobHQyEWEc",
                        practiceLink: "https://leetcode.com/problems/spiral-matrix/",
                        articleLink: "https://www.geeksforgeeks.org/print-a-given-matrix-in-spiral-form/",
                        difficulty: "Medium",
                    },
                    {
                        title: "Search a 2D Matrix",
                        youtubeLink: "https://www.youtube.com/watch?v=ZYpYur0znng",
                        practiceLink: "https://leetcode.com/problems/search-a-2d-matrix/",
                        articleLink: "https://www.geeksforgeeks.org/search-in-row-wise-and-column-wise-sorted-matrix/",
                        difficulty: "Medium",
                    },
                ],
            },
        ],
    },
    {
        title: "Sorting & Searching",
        topics: [
            {
                title: "Important Algorithms",
                problems: [
                    {
                        title: "Binary Search",
                        youtubeLink: "https://www.youtube.com/watch?v=13dfkNrtzqI",
                        practiceLink: "https://leetcode.com/problems/binary-search/",
                        articleLink: "https://www.geeksforgeeks.org/binary-search/",
                        difficulty: "Easy",
                    },
                    {
                        title: "Search in Rotated Sorted Array",
                        youtubeLink: "https://www.youtube.com/watch?v=r3pMQ8-Ad5s",
                        practiceLink: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
                        articleLink: "https://www.geeksforgeeks.org/search-an-element-in-a-sorted-and-pivoted-array/",
                        difficulty: "Medium",
                    },
                ],
            },
        ],
    },
    {
        title: "Linked Lists",
        topics: [
            {
                title: "Singly Linked List",
                problems: [
                    {
                        title: "Reverse a Linked List",
                        youtubeLink: "https://www.youtube.com/watch?v=iRtLExE-r0I",
                        practiceLink: "https://leetcode.com/problems/reverse-linked-list/",
                        articleLink: "https://www.geeksforgeeks.org/reverse-a-linked-list/",
                        difficulty: "Easy",
                    },
                    {
                        title: "Detect Cycle in Linked List",
                        youtubeLink: "https://www.youtube.com/watch?v=jcZtMh_jov0",
                        practiceLink: "https://leetcode.com/problems/linked-list-cycle/",
                        articleLink: "https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/",
                        difficulty: "Easy",
                    },
                    {
                        title: "Merge Two Sorted Lists",
                        youtubeLink: "https://www.youtube.com/watch?v=XIdigk956u0",
                        practiceLink: "https://leetcode.com/problems/merge-two-sorted-lists/",
                        articleLink: "https://www.geeksforgeeks.org/merge-two-sorted-linked-lists/",
                        difficulty: "Easy",
                    },
                ],
            },
        ],
    },
    {
        title: "Stacks & Queues",
        topics: [
            {
                title: "Stack Problems",
                problems: [
                    {
                        title: "Valid Parentheses",
                        youtubeLink: "https://www.youtube.com/watch?v=wkDfsKijrZ8",
                        practiceLink: "https://leetcode.com/problems/valid-parentheses/",
                        articleLink: "https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/",
                        difficulty: "Easy",
                    },
                    {
                        title: "Next Greater Element",
                        youtubeLink: "https://www.youtube.com/watch?v=Du881K7Jtk8",
                        practiceLink: "https://leetcode.com/problems/next-greater-element-i/",
                        articleLink: "https://www.geeksforgeeks.org/next-greater-element/",
                        difficulty: "Medium",
                    },
                ],
            },
        ],
    },
];

const seedDB = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        console.log("Clearing existing chapters...");
        await Chapter.deleteMany({});

        console.log("Inserting seed data...");
        await Chapter.insertMany(seedData);

        console.log("Database Seeded Successfully");
        process.exit();
    } catch (err) {
        console.error("Error seeding database:", err);
        process.exit(1);
    }
};

seedDB();
