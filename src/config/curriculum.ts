/**
 * SQL for Data Engineers — Structured Learning Experience
 * Curriculum configuration: 10 modules, 58 flashcards.
 * Updated with realistic, content-driven learning time estimates,
 * enterprise applications, module summary takeaways, and quiz teasers.
 */

export type CurriculumDifficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface CurriculumFlashcard {
  learningOrder: number;
  flashcardNumber: string;
  currentTitle: string;
  improvedTitle: string;
  difficulty: CurriculumDifficulty;
  learningGoal: string;
  estimatedReadingTime: string;
  prerequisiteFlashcards: string[];
  enterpriseImportance: number; // 1-5
  interviewImportance: number;  // 1-5
  /** slug used to link to /categories/sql/<slug> */
  slug: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CurriculumModule {
  number: number;
  title: string;
  description: string;
  learningObjective: string;
  skillsGained: string[];
  enterpriseApplications: string[];
  summaryKeyTakeaways: string[];
  estimatedTime: string;
  prerequisiteModules: number[];
  difficulty: string;
  difficultyRange: CurriculumDifficulty[];
  flashcards: CurriculumFlashcard[];
  quiz: {
    title: string;
    description: string;
    questions: QuizQuestion[];
  };
}

export const sqlCurriculum: CurriculumModule[] = [
  {
    number: 1,
    title: 'How SQL Actually Thinks: The Query Execution Model',
    description:
      'Before writing a single join or aggregate, a data engineer needs to understand how SQL reads their code. This module dismantles the biggest misconception in SQL: that queries execute in the order you write them. You will learn SQL\'s internal logical processing order, how NULL values create a silent three-valued logic system that breaks comparisons in surprising ways, and why WHERE and HAVING are not interchangeable.',
    learningObjective:
      'Understand how a SQL engine internally evaluates a query — from FROM to SELECT — and why writing SQL in the wrong mental model causes bugs that are invisible to the eye but catastrophic at scale.',
    skillsGained: ['SQL logical processing order', 'NULL semantics', 'Filter clause selection'],
    enterpriseApplications: [
      'Building production dbt transformation models without unexpected column alias errors.',
      'Optimizing Snowflake and BigQuery analytical queries by pushing filters early in the processing order.',
      'Preventing silent data corruption in revenue reporting caused by improper NULL comparison handling.',
    ],
    summaryKeyTakeaways: [
      'SQL is declarative: execution order is FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
      'NULL represents missing data and follows Three-Valued Logic (TRUE / FALSE / UNKNOWN).',
      'WHERE filters raw rows before aggregation; HAVING filters group buckets after aggregation.',
    ],
    estimatedTime: '44 min (3 cards · avg 14.7 min)',
    prerequisiteModules: [],
    difficulty: 'Beginner',
    difficultyRange: ['Beginner'],
    flashcards: [
      {
        learningOrder: 1,
        flashcardNumber: 'SQL-001',
        currentTitle: 'SQL Logical Query Processing Order',
        improvedTitle: "Why SQL Executes Nothing Like You Write It: The 8-Step Processing Model",
        difficulty: 'Beginner',
        learningGoal:
          'Internalize that SQL is declarative — the engine decides physical execution order, not the developer. Understand all 8 clauses in logical order (FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT).',
        estimatedReadingTime: '15 min',
        prerequisiteFlashcards: [],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'sql-logical-query-processing-order',
      },
      {
        learningOrder: 2,
        flashcardNumber: 'SQL-002',
        currentTitle: 'NULL Values & Three-Valued Logic',
        improvedTitle: 'The Hidden Logic Bug: Why NULL Comparisons Silently Break Your SQL Queries',
        difficulty: 'Beginner',
        learningGoal:
          'Understand that NULL is not a value but the absence of a value, and that SQL operates on three-valued logic (TRUE / FALSE / UNKNOWN). Master IS NULL, IS NOT NULL, COALESCE, and NULLIF to write NULL-safe queries.',
        estimatedReadingTime: '15 min',
        prerequisiteFlashcards: ['SQL-001'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'null-values-three-valued-logic',
      },
      {
        learningOrder: 3,
        flashcardNumber: 'SQL-003',
        currentTitle: 'WHERE vs. HAVING',
        improvedTitle: 'Filtering Before vs. After Aggregation: Mastering WHERE vs. HAVING',
        difficulty: 'Beginner',
        learningGoal:
          'Understand why WHERE filters raw rows before aggregation and HAVING filters aggregated groups after. Know when to use each and how misplacing either causes incorrect query results.',
        estimatedReadingTime: '14 min',
        prerequisiteFlashcards: ['SQL-001', 'SQL-002'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'where-vs-having',
      },
    ],
    quiz: {
      title: 'Module 1 Knowledge Assessment',
      description: 'Test your understanding of SQL query evaluation order and NULL semantics.',
      questions: [
        {
          id: 'q1-1',
          question: 'In what logical step does the database engine evaluate SELECT column aliases?',
          options: ['Before the WHERE clause', 'After WHERE, GROUP BY, and HAVING', 'First step of query evaluation', 'Simultaneously with FROM'],
          correctIndex: 1,
          explanation: 'SELECT runs in Step 5, long after FROM (Step 1), WHERE (Step 2), GROUP BY (Step 3), and HAVING (Step 4).',
        },
        {
          id: 'q1-2',
          question: 'What is the result of the expression NULL = NULL in SQL?',
          options: ['TRUE', 'FALSE', 'UNKNOWN', 'ERROR'],
          correctIndex: 2,
          explanation: 'SQL uses three-valued logic. Comparing NULL to anything using equality yields UNKNOWN.',
        },
        {
          id: 'q1-3',
          question: 'Why should unaggregated row filters be placed in WHERE instead of HAVING?',
          options: ['HAVING is deprecated in modern SQL', 'WHERE filters rows before grouping, reducing RAM allocation for GROUP BY', 'HAVING only works on integer columns', 'WHERE executes after SELECT'],
          correctIndex: 1,
          explanation: 'WHERE discards rows before the GROUP BY hash table is created, minimizing RAM consumption and preventing disk spilling.',
        },
      ],
    },
  },

  {
    number: 2,
    title: 'Building a Solid Schema: DDL and Data Integrity',
    description:
      'Every analytical bug you chase downstream was born from a schema decision made upstream. This module teaches you how to design solid relational schemas using Data Definition Language: choosing the right data types, enforcing constraints, managing data through DML transactions, and handling business logic for conditional values.',
    learningObjective:
      'Design and manage production-ready relational schemas using DDL, enforce data integrity at the engine level, safely mutate data with transactional DML, and express conditional business logic cleanly using CASE WHEN and COALESCE.',
    skillsGained: ['Schema design', 'Constraint enforcement', 'Transactional DML', 'Conditional business logic in SQL'],
    enterpriseApplications: [
      'Designing resilient transactional tables for e-commerce, banking, and SaaS platforms.',
      'Choosing identity strategies (Surrogate UUIDs vs Natural Keys) to balance write scale and join performance.',
      'Implementing safe multi-statement database migrations with transaction control.',
    ],
    summaryKeyTakeaways: [
      'DDL defines structural boundaries; proper data type selection prevents memory bloat and overflow.',
      'DML mutations inside ACID transactions ensure atomicity across complex operations.',
      'CASE WHEN, COALESCE, and NULLIF express conditional business rules cleanly inside SQL engines.',
    ],
    estimatedTime: '1 hr 7 min (4 cards · avg 16.8 min)',
    prerequisiteModules: [1],
    difficulty: 'Beginner → Intermediate',
    difficultyRange: ['Beginner', 'Intermediate'],
    flashcards: [
      {
        learningOrder: 4,
        flashcardNumber: 'SQL-004',
        currentTitle: 'Data Definition Language (DDL): Tables, Data Types & Constraints',
        improvedTitle: 'Designing Production-Ready Schemas: Data Types, Constraints, and DDL Best Practices',
        difficulty: 'Beginner',
        learningGoal:
          'Learn to create tables with precise data types (BIGINT vs INT, NUMERIC vs FLOAT), enforce PRIMARY KEY, FOREIGN KEY, NOT NULL, and UNIQUE constraints, and understand when schema design choices prevent outages vs. allow silent corruption.',
        estimatedReadingTime: '16 min',
        prerequisiteFlashcards: ['SQL-001'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'ddl-tables-types-constraints',
      },
      {
        learningOrder: 5,
        flashcardNumber: 'SQL-005',
        currentTitle: 'Key Management: Natural vs. Surrogate Keys',
        improvedTitle: 'Natural Keys vs. Surrogate Keys: Choosing the Right Identity Strategy for Your Tables',
        difficulty: 'Beginner',
        learningGoal:
          'Understand the trade-offs between natural keys (email, SSN) and surrogate keys (auto-increment ID, UUID). Know when natural keys are dangerous and when surrogate keys are the right engineering choice.',
        estimatedReadingTime: '14 min',
        prerequisiteFlashcards: ['SQL-004'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'key-management-natural-vs-surrogate-keys',
      },
      {
        learningOrder: 6,
        flashcardNumber: 'SQL-006',
        currentTitle: 'DML: INSERT, UPDATE, DELETE & Transactions',
        improvedTitle: 'Safely Mutating Production Data: INSERT, UPDATE, DELETE, and Transaction Control',
        difficulty: 'Intermediate',
        learningGoal:
          'Master the four DML operations within ACID-compliant transactions using BEGIN / COMMIT / ROLLBACK. Learn how to batch mutations safely, avoid locking issues, and protect production data from partial failures.',
        estimatedReadingTime: '19 min',
        prerequisiteFlashcards: ['SQL-004'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'dml-insert-update-delete-transactions',
      },
      {
        learningOrder: 7,
        flashcardNumber: 'SQL-007',
        currentTitle: 'CASE WHEN, COALESCE & NULLIF',
        improvedTitle: 'Expressing Business Logic Directly in SQL: CASE WHEN, COALESCE, and NULLIF',
        difficulty: 'Intermediate',
        learningGoal:
          'Use CASE WHEN to implement conditional transformations inline in SQL, COALESCE to replace NULL with meaningful defaults, and NULLIF to suppress unwanted zero-division and sentinel values.',
        estimatedReadingTime: '18 min',
        prerequisiteFlashcards: ['SQL-002', 'SQL-004'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'case-when-coalesce-nullif',
      },
    ],
    quiz: {
      title: 'Module 2 Knowledge Assessment',
      description: 'Validate your knowledge of schema constraints, transactions, and conditional expressions.',
      questions: [
        {
          id: 'q2-1',
          question: 'Which SQL function evaluates arguments in order and returns the first non-NULL value?',
          options: ['NULLIF', 'COALESCE', 'CASE WHEN', 'CONCAT'],
          correctIndex: 1,
          explanation: 'COALESCE(val1, val2, val3) returns the first non-NULL argument in the list.',
        },
        {
          id: 'q2-2',
          question: 'What happens if a statement inside a BEGIN / COMMIT block fails and ROLLBACK is issued?',
          options: ['Only the failed statement is undone', 'All changes since BEGIN are reverted completely', 'The table is deleted', 'Changes are committed partially'],
          correctIndex: 1,
          explanation: 'ROLLBACK guarantees Atomicity in ACID transactions, reverting all operations back to the state at BEGIN.',
        },
      ],
    },
  },

  {
    number: 3,
    title: 'Assembling Data: Joins and Set Operations',
    description:
      'Data engineering is fundamentally an assembly problem: taking normalized tables and combining them into unified analytical views. This module teaches every join type from first principles, the critical mistakes that silently destroy data, and how to use set operations to stack, intersect, and subtract result sets. You will also learn advanced join patterns used in real production pipelines.',
    learningObjective:
      'Master the complete SQL join taxonomy, understand how each join type treats unmatched rows, use set algebra operations to combine and filter result sets, and recognize advanced join patterns used in enterprise production queries.',
    skillsGained: ['Full join taxonomy', 'Set operations', 'Anti-join patterns', 'Non-equi joins', 'Multi-table join topology'],
    enterpriseApplications: [
      'Combining multi-source ERP, CRM, and transactional data in Enterprise Data Warehouses.',
      'Diagnosing and fixing metric duplication caused by fan traps and circular join topologies.',
      'Performing bulk data updates across normalized schema tables cleanly.',
    ],
    summaryKeyTakeaways: [
      'INNER, LEFT, RIGHT, and FULL OUTER joins combine rows according to relational set intersections.',
      'EXISTS and NOT EXISTS semi-joins filter by row presence without inflating row counts.',
      'Range and non-equi joins enable temporal lookups, tiered pricing, and SCD Type 2 matching.',
    ],
    estimatedTime: '2 hrs 15 min (7 cards · avg 19.3 min)',
    prerequisiteModules: [1, 2],
    difficulty: 'Intermediate',
    difficultyRange: ['Intermediate', 'Advanced'],
    flashcards: [
      {
        learningOrder: 8,
        flashcardNumber: 'SQL-008',
        currentTitle: 'Relational Joins 101: INNER, LEFT, RIGHT, and FULL OUTER JOINs',
        improvedTitle: 'Combining Related Business Data: Mastering INNER, LEFT, RIGHT, and FULL OUTER JOINs',
        difficulty: 'Intermediate',
        learningGoal:
          'Understand all four standard join types using a set-algebra mental model. Learn why placing a WHERE filter on a LEFT JOIN right-table column silently converts it to an INNER JOIN and how to prevent this production bug.',
        estimatedReadingTime: '19 min',
        prerequisiteFlashcards: ['SQL-001', 'SQL-002'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'relational-joins-101',
      },
      {
        learningOrder: 9,
        flashcardNumber: 'SQL-009',
        currentTitle: 'Cross Join & Cartesian Product',
        improvedTitle: 'When Every Row Meets Every Row: Understanding CROSS JOINs and Cartesian Products',
        difficulty: 'Intermediate',
        learningGoal:
          'Understand how a CROSS JOIN generates a full Cartesian product, recognize accidental Cartesian products as a major performance risk, and know the legitimate use cases for intentional CROSS JOINs.',
        estimatedReadingTime: '17 min',
        prerequisiteFlashcards: ['SQL-008'],
        enterpriseImportance: 4,
        interviewImportance: 3,
        slug: 'cross-join-cartesian-product',
      },
      {
        learningOrder: 10,
        flashcardNumber: 'SQL-010',
        currentTitle: 'Semi-Joins & Anti-Joins: EXISTS vs IN',
        improvedTitle: 'Filtering by Existence: Semi-Joins and Anti-Joins Using EXISTS and NOT EXISTS',
        difficulty: 'Intermediate',
        learningGoal:
          'Distinguish semi-joins from anti-joins using EXISTS, NOT EXISTS, IN, and NOT IN. Understand why NOT IN is dangerous with NULLs and when to prefer NOT EXISTS.',
        estimatedReadingTime: '18 min',
        prerequisiteFlashcards: ['SQL-008', 'SQL-002'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'semi-joins-anti-joins-exists-vs-in',
      },
      {
        learningOrder: 11,
        flashcardNumber: 'SQL-011',
        currentTitle: 'Non-Equi Joins & Range Joins',
        improvedTitle: 'Joining Rows by Range Conditions: Non-Equi Joins and Interval Overlap Patterns',
        difficulty: 'Intermediate',
        learningGoal:
          'Master non-equi join patterns where the join predicate uses inequality operators. Apply range joins to real problems: matching events to time windows, applying tiered pricing brackets, and resolving SCD Type 2 date ranges.',
        estimatedReadingTime: '19 min',
        prerequisiteFlashcards: ['SQL-008'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'non-equi-joins-range-joins',
      },
      {
        learningOrder: 12,
        flashcardNumber: 'SQL-013',
        currentTitle: 'Set Operations: UNION, INTERSECT, EXCEPT',
        improvedTitle: 'Stacking, Overlapping, and Subtracting Result Sets: UNION, INTERSECT, and EXCEPT',
        difficulty: 'Intermediate',
        learningGoal:
          'Apply set algebra operators to combine result sets vertically: UNION ALL for appending, UNION for deduplication, INTERSECT for common rows, and EXCEPT for row subtraction.',
        estimatedReadingTime: '17 min',
        prerequisiteFlashcards: ['SQL-008'],
        enterpriseImportance: 4,
        interviewImportance: 4,
        slug: 'set-operations-union-intersect-except',
      },
      {
        learningOrder: 13,
        flashcardNumber: 'SQL-013',
        currentTitle: 'Multi-Table Join Topology & Circular Joins',
        improvedTitle: 'Orchestrating Multi-Table Joins: Star Topology, Fan Traps, and Circular Join Pitfalls',
        difficulty: 'Advanced',
        learningGoal:
          'Understand how join topology (star, chain, circular) affects correctness and performance. Diagnose and prevent fan traps where joining two one-to-many tables inflates metrics through row multiplication.',
        estimatedReadingTime: '23 min',
        prerequisiteFlashcards: ['SQL-008', 'SQL-009', 'SQL-012'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'multi-table-join-topology-circular-joins',
      },
      {
        learningOrder: 14,
        flashcardNumber: 'SQL-014',
        currentTitle: 'Advanced DML: UPDATE & DELETE with Joins',
        improvedTitle: 'Bulk-Updating and Deleting Rows Across Tables: Advanced DML with JOIN Predicates',
        difficulty: 'Advanced',
        learningGoal:
          'Write safe, performant UPDATE and DELETE statements that target specific rows using JOIN conditions. Learn platform-specific syntax and understand the lock impact of bulk DML on production tables.',
        estimatedReadingTime: '22 min',
        prerequisiteFlashcards: ['SQL-006', 'SQL-008'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'advanced-dml-update-delete-with-joins',
      },
    ],
    quiz: {
      title: 'Module 3 Knowledge Assessment',
      description: 'Test your understanding of relational joins, set operations, and anti-joins.',
      questions: [
        {
          id: 'q3-1',
          question: 'Why is NOT IN (subquery) dangerous when the subquery returns a NULL value?',
          options: ['It throws a syntax error', 'It returns 0 rows because UNKNOWN comparison invalidates all matches', 'It converts to INNER JOIN', 'It deletes rows'],
          correctIndex: 1,
          explanation: 'In SQL three-valued logic, `val NOT IN (1, 2, NULL)` evaluates to UNKNOWN for all rows, causing the query to return empty results.',
        },
        {
          id: 'q3-2',
          question: 'What is a "Fan Trap" in multi-table joins?',
          options: ['A cooling fan failure in a DB server', 'Row multiplication occurring when joining two 1-to-many tables through a central master table', 'A type of B-Tree index corruption', 'An invalid CROSS JOIN syntax'],
          correctIndex: 1,
          explanation: 'A fan trap occurs when joining two one-to-many child tables to a parent, causing duplicate row multiplication and inflated aggregates.',
        },
      ],
    },
  },

  {
    number: 4,
    title: 'Aggregating and Summarizing Business Data',
    description:
      'Aggregation is the engine of every analytics use case: revenue by region, orders by category, daily active users. This module teaches you to move beyond simple GROUP BY to write sophisticated multi-dimensional rollups, conditional aggregations, and pivot tables — all within a single SQL statement.',
    learningObjective:
      'Write sophisticated SQL aggregations that produce multi-dimensional business summaries, conditional pivot-style reports, and correctly ordered analytical result sets from a single query statement.',
    skillsGained: ['GROUP BY patterns', 'Multi-dimensional aggregation', 'Conditional aggregation', 'Deterministic ordering'],
    enterpriseApplications: [
      'Generating multi-dimensional executive KPI dashboards and financial rollups.',
      'Pivoting wide transactional metrics into quarterly and regional breakdown matrices.',
      'Implementing deterministic API pagination for large analytical datasets.',
    ],
    summaryKeyTakeaways: [
      'GROUP BY collapses detail rows into summary groups, while aggregate functions calculate metrics per group.',
      'ROLLUP, CUBE, and GROUPING SETS compute subtotals and grand totals in a single query pass.',
      'Conditional aggregation using CASE WHEN inside aggregates builds pivot tables without external tools.',
    ],
    estimatedTime: '1 hr 29 min (4 cards · avg 22.3 min)',
    prerequisiteModules: [1, 2, 3],
    difficulty: 'Intermediate',
    difficultyRange: ['Intermediate', 'Advanced'],
    flashcards: [
      {
        learningOrder: 15,
        flashcardNumber: 'SQL-015',
        currentTitle: 'SQL Aggregations & GROUP BY',
        improvedTitle: 'Summarizing Business Data at Scale: GROUP BY, Aggregate Functions, and Filter Patterns',
        difficulty: 'Intermediate',
        learningGoal:
          'Master GROUP BY aggregations with SUM, COUNT, AVG, MIN, MAX. Understand the rules of what can appear in SELECT alongside GROUP BY, how DISTINCT COUNT works, and how FILTER on aggregates produces cleaner code.',
        estimatedReadingTime: '20 min',
        prerequisiteFlashcards: ['SQL-001', 'SQL-003'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'sql-aggregations-group-by',
      },
      {
        learningOrder: 16,
        flashcardNumber: 'SQL-016',
        currentTitle: 'GROUPING SETS, CUBE & ROLLUP',
        improvedTitle: 'Multi-Dimensional Reporting in One Query: GROUPING SETS, ROLLUP, and CUBE',
        difficulty: 'Advanced',
        learningGoal:
          'Generate subtotals, grand totals, and cross-dimensional summaries without running multiple queries. Identify the GROUPING() function to distinguish actual NULL values from NULL subtotal rows.',
        estimatedReadingTime: '25 min',
        prerequisiteFlashcards: ['SQL-015'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'grouping-sets-cube-rollup',
      },
      {
        learningOrder: 17,
        flashcardNumber: 'SQL-017',
        currentTitle: 'Pivoting & Unpivoting: Conditional Aggregation',
        improvedTitle: 'Rotating Rows into Columns: Building Pivot Tables with Conditional Aggregation',
        difficulty: 'Advanced',
        learningGoal:
          'Transform narrow row-per-metric data into wide pivot table formats using CASE WHEN inside aggregate functions. Implement unpivoting to normalize wide tables back to tidy long format.',
        estimatedReadingTime: '25 min',
        prerequisiteFlashcards: ['SQL-015', 'SQL-007'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'pivoting-unpivoting-conditional-aggregation',
      },
      {
        learningOrder: 18,
        flashcardNumber: 'SQL-018',
        currentTitle: 'Deterministic Ordering & LIMIT/OFFSET',
        improvedTitle: 'Guaranteed Consistent Results: Deterministic Ordering, LIMIT, and Pagination Pitfalls',
        difficulty: 'Intermediate',
        learningGoal:
          'Understand why ORDER BY without a unique tiebreaker produces non-deterministic results. Implement correct LIMIT/OFFSET pagination, understand its O(n) cost at large offsets, and know keyset pagination as the production-grade alternative.',
        estimatedReadingTime: '19 min',
        prerequisiteFlashcards: ['SQL-001', 'SQL-015'],
        enterpriseImportance: 4,
        interviewImportance: 4,
        slug: 'deterministic-ordering-limit-offset',
      },
    ],
    quiz: {
      title: 'Module 4 Knowledge Assessment',
      description: 'Evaluate your aggregation, grouping sets, and pivoting expertise.',
      questions: [
        {
          id: 'q4-1',
          question: 'What is the function of the GROUPING() system function in ROLLUP / CUBE queries?',
          options: ['It groups rows alphabetically', 'It returns 1 if a NULL value represents a subtotal row, and 0 for real data', 'It counts total rows', 'It replaces CASE WHEN'],
          correctIndex: 1,
          explanation: 'GROUPING(col) returns 1 when the column has been aggregated out to form a subtotal or grand total, enabling safe subtotal labeling.',
        },
      ],
    },
  },

  {
    number: 5,
    title: 'Advanced Query Design: Subqueries, CTEs, and Recursive Queries',
    description:
      "This is where SQL transforms from a query tool into an engineering language. You will learn how to decompose complex multi-step transformations into clean, readable pipelines using Common Table Expressions, when subqueries are the right tool versus a liability, and how to traverse tree structures using recursive CTEs. This is the module that separates analysts who write SQL from engineers who design SQL.",
    learningObjective:
      'Design clean, maintainable multi-stage SQL pipelines using CTEs, choose the right subquery pattern for each use case, and traverse hierarchical data structures using recursive CTEs.',
    skillsGained: ['CTE pipelines', 'Subquery types', 'Correlated subquery optimization', 'Recursive hierarchy traversal'],
    enterpriseApplications: [
      'Refactoring 1000+ line legacy SQL scripts into modular, testable dbt models.',
      'Traversing enterprise org charts, product taxonomy trees, and bill-of-materials graph structures.',
      'Optimizing subquery execution by converting correlated subqueries into set operations or joins.',
    ],
    summaryKeyTakeaways: [
      'CTEs improve readability and maintainability by structuring queries into top-to-bottom logical stages.',
      'Correlated subqueries evaluate per row and should be rewritten as joins or window functions at scale.',
      'Recursive CTEs traverse hierarchical graphs using anchor and recursive members until termination.',
    ],
    estimatedTime: '1 hr 37 min (4 cards · avg 24.3 min)',
    prerequisiteModules: [1, 2, 3, 4],
    difficulty: 'Advanced',
    difficultyRange: ['Advanced'],
    flashcards: [
      {
        learningOrder: 19,
        flashcardNumber: 'SQL-019',
        currentTitle: 'Common Table Expressions (CTEs): WITH Clause vs. Subqueries & Inlining',
        improvedTitle: 'Building Modular SQL Pipelines with Common Table Expressions (CTEs)',
        difficulty: 'Advanced',
        learningGoal:
          'Replace spaghetti nested subqueries with clean top-to-bottom CTE pipelines using the WITH clause. Understand CTE materialization vs. inlining behavior and how it affects query optimizer predicate pushdown and performance.',
        estimatedReadingTime: '23 min',
        prerequisiteFlashcards: ['SQL-001', 'SQL-015'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'common-table-expressions-cte-vs-subqueries',
      },
      {
        learningOrder: 20,
        flashcardNumber: 'SQL-020',
        currentTitle: 'Subqueries: Scalar, Correlated & Derived',
        improvedTitle: 'Using Inline Data Sources: Scalar, Derived, and Correlated Subquery Patterns',
        difficulty: 'Advanced',
        learningGoal:
          'Distinguish scalar subqueries, derived table subqueries, and correlated subqueries. Know when each type is appropriate and when a correlated subquery becomes an O(n²) performance disaster.',
        estimatedReadingTime: '24 min',
        prerequisiteFlashcards: ['SQL-019'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'subqueries-scalar-correlated-derived',
      },
      {
        learningOrder: 21,
        flashcardNumber: 'SQL-021',
        currentTitle: 'Correlated Subqueries vs. Joins',
        improvedTitle: 'When to Replace a Correlated Subquery with a Join: A Performance Decision Framework',
        difficulty: 'Advanced',
        learningGoal:
          'Diagnose when a correlated subquery should be rewritten as a JOIN or a window function for performance. Build a mental decision tree for choosing the right pattern.',
        estimatedReadingTime: '24 min',
        prerequisiteFlashcards: ['SQL-020', 'SQL-008'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'correlated-subqueries-vs-joins',
      },
      {
        learningOrder: 22,
        flashcardNumber: 'SQL-022',
        currentTitle: 'Recursive CTEs: Hierarchical & Graph Data',
        improvedTitle: 'Traversing Organizational Hierarchies and Graph Structures with Recursive CTEs',
        difficulty: 'Advanced',
        learningGoal:
          'Write recursive CTEs with anchor and recursive members to traverse tree-structured data: org charts, product categories, folder hierarchies, and graph paths. Understand termination conditions to prevent infinite recursion.',
        estimatedReadingTime: '26 min',
        prerequisiteFlashcards: ['SQL-019'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'recursive-ctes-hierarchical-graph-data',
      },
    ],
    quiz: {
      title: 'Module 5 Knowledge Assessment',
      description: 'Test your understanding of CTE pipelines, correlated subquery refactoring, and recursion.',
      questions: [
        {
          id: 'q5-1',
          question: 'What are the two essential component queries that make up a Recursive CTE?',
          options: ['Scalar query and Vector query', 'Anchor member and Recursive member', 'INNER JOIN and LEFT JOIN', 'SELECT clause and WHERE clause'],
          correctIndex: 1,
          explanation: 'A Recursive CTE consists of an Anchor Member (base result) UNION ALLed with a Recursive Member that references the CTE name.',
        },
      ],
    },
  },

  {
    number: 6,
    title: 'Analytical SQL: Window Functions and Time-Series Patterns',
    description:
      'Window functions are the most powerful and most misunderstood feature in analytical SQL. They make it possible to compute running totals, rank records, detect gaps in time series, and compare rows across time — all without collapsing your data. This module teaches window functions from the ground up through production-grade time series patterns used in real data warehouses every day.',
    learningObjective:
      'Use the complete window function toolkit — from basic OVER clause mechanics through complex frame-based aggregations — to compute sophisticated analytical metrics, rank records, detect patterns over time, and solve classic time-series engineering problems.',
    skillsGained: ['Window function mechanics', 'Ranking', 'LAG/LEAD', 'Frame specification', 'Gaps-and-islands', 'Time series analysis'],
    enterpriseApplications: [
      'Computing month-over-month growth, running totals, and moving averages on executive metrics.',
      'Deduplicating streaming event records and selecting latest-record-per-entity snapshots.',
      'Detecting session gaps and continuous active user streaks using Gaps-and-Islands algorithms.',
    ],
    summaryKeyTakeaways: [
      'OVER() clause calculates group metrics attached to individual rows without collapsing granularity.',
      'ROW_NUMBER(), RANK(), and DENSE_RANK() provide deterministic record ranking and deduplication.',
      'LAG() and LEAD() enable cross-row time-series comparisons without costly self-joins.',
    ],
    estimatedTime: '3 hrs 54 min (9 cards · avg 26.0 min)',
    prerequisiteModules: [1, 2, 3, 4, 5],
    difficulty: 'Advanced → Expert',
    difficultyRange: ['Advanced', 'Expert'],
    flashcards: [
      {
        learningOrder: 23,
        flashcardNumber: 'SQL-023',
        currentTitle: 'Window Functions 101: OVER Clause, PARTITION BY & ORDER BY',
        improvedTitle: 'Computing Group Metrics Without Losing Row Detail: The Window Function OVER Clause',
        difficulty: 'Advanced',
        learningGoal:
          'Understand the window function execution model: how OVER() defines a partition frame, how PARTITION BY creates independent calculation windows, and how ORDER BY introduces row ordering for cumulative metrics.',
        estimatedReadingTime: '24 min',
        prerequisiteFlashcards: ['SQL-015'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'window-functions-fundamentals-over-clause',
      },
      {
        learningOrder: 24,
        flashcardNumber: 'SQL-024',
        currentTitle: 'Window Functions vs. GROUP BY',
        improvedTitle: 'When to Group vs. When to Window: Choosing Between GROUP BY and Window Functions',
        difficulty: 'Advanced',
        learningGoal:
          'Build the mental decision framework for choosing GROUP BY (collapse rows into summary) vs. window functions (attach metrics to each row). Know how to combine both in a single query.',
        estimatedReadingTime: '23 min',
        prerequisiteFlashcards: ['SQL-023', 'SQL-015'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'window-functions-vs-group-by',
      },
      {
        learningOrder: 25,
        flashcardNumber: 'SQL-025',
        currentTitle: 'Ranking Window Functions: ROW_NUMBER(), RANK(), DENSE_RANK()',
        improvedTitle: 'Ranking and Deduplicating Records: ROW_NUMBER(), RANK(), and DENSE_RANK()',
        difficulty: 'Advanced',
        learningGoal:
          'Apply ROW_NUMBER() for deduplication and latest-record selection, RANK() for competition-style rankings with gaps, and DENSE_RANK() for gapless rankings.',
        estimatedReadingTime: '25 min',
        prerequisiteFlashcards: ['SQL-023'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'ranking-window-functions-row-number-rank-dense-rank',
      },
      {
        learningOrder: 26,
        flashcardNumber: 'SQL-026',
        currentTitle: 'Value Window Functions: LEAD(), LAG(), FIRST_VALUE(), LAST_VALUE()',
        improvedTitle: 'Comparing Rows Across Time: LEAD(), LAG(), FIRST_VALUE(), and LAST_VALUE()',
        difficulty: 'Advanced',
        learningGoal:
          'Use LAG() to compare each row to the previous row (month-over-month change), LEAD() to peek at the next row, FIRST_VALUE() and LAST_VALUE() to capture boundary records within a window partition.',
        estimatedReadingTime: '27 min',
        prerequisiteFlashcards: ['SQL-023', 'SQL-025'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'value-window-functions-lead-lag-first-value-last-value',
      },
      {
        learningOrder: 27,
        flashcardNumber: 'SQL-027',
        currentTitle: 'Window Frames: ROWS BETWEEN & RANGE BETWEEN',
        improvedTitle: 'Controlling the Calculation Window: ROWS BETWEEN and RANGE BETWEEN Frame Clauses',
        difficulty: 'Advanced',
        learningGoal:
          'Define precise window frame boundaries using ROWS BETWEEN (physical row count) vs. RANGE BETWEEN (logical value range). Use these to build rolling averages, expanding cumulative sums, and bounded lookback windows.',
        estimatedReadingTime: '26 min',
        prerequisiteFlashcards: ['SQL-023', 'SQL-024'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'window-frames-rows-between-range-between',
      },
      {
        learningOrder: 28,
        flashcardNumber: 'SQL-028',
        currentTitle: 'Aggregate Window Frames: ROWS vs. RANGE',
        improvedTitle: 'Running Totals and Moving Averages: Aggregate Window Functions with Frame Control',
        difficulty: 'Advanced',
        learningGoal:
          'Combine aggregate functions (SUM, AVG, COUNT) with window frames to compute running totals, moving averages, and period-bounded cumulative metrics.',
        estimatedReadingTime: '26 min',
        prerequisiteFlashcards: ['SQL-027'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'aggregate-window-frames-rows-vs-range',
      },
      {
        learningOrder: 29,
        flashcardNumber: 'SQL-029',
        currentTitle: 'Advanced Window Patterns: Gaps and Islands',
        improvedTitle: 'Finding Continuous Sequences in Noisy Data: The Gaps-and-Islands Window Pattern',
        difficulty: 'Expert',
        learningGoal:
          'Apply the classic gaps-and-islands technique using ROW_NUMBER() differencing to identify consecutive sequences and detect breaks in event streams, session boundaries, and contiguous date ranges.',
        estimatedReadingTime: '30 min',
        prerequisiteFlashcards: ['SQL-025', 'SQL-026', 'SQL-027'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'advanced-window-patterns-gaps-and-islands',
      },
      {
        learningOrder: 30,
        flashcardNumber: 'SQL-030',
        currentTitle: 'Time-Series Gap Filling & Islands and Gaps',
        improvedTitle: 'Filling Missing Time-Series Data: Gap Filling and Calendar Join Patterns',
        difficulty: 'Expert',
        learningGoal:
          'Generate dense date/time series using calendar tables or recursive CTEs, then LEFT JOIN sparse event data to fill gaps. Apply forward-fill and zero-fill strategies for complete time-series charts.',
        estimatedReadingTime: '30 min',
        prerequisiteFlashcards: ['SQL-029', 'SQL-022'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'time-series-gap-filling-islands-and-gaps',
      },
      {
        learningOrder: 31,
        flashcardNumber: 'SQL-031',
        currentTitle: 'Temporal Data & Timezone Handling',
        improvedTitle: 'Handling Dates, Timestamps, and Timezones Correctly in Production SQL',
        difficulty: 'Advanced',
        learningGoal:
          'Work correctly with DATE, TIMESTAMP, and TIMESTAMPTZ types. Convert between timezones without silent errors, truncate and extract date parts for grouping, and avoid DST boundary bugs.',
        estimatedReadingTime: '23 min',
        prerequisiteFlashcards: ['SQL-015'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'temporal-data-timezone-handling',
      },
    ],
    quiz: {
      title: 'Module 6 Knowledge Assessment',
      description: 'Master analytical SQL, window frame specifications, and time-series patterns.',
      questions: [
        {
          id: 'q6-1',
          question: 'What is the primary difference between RANK() and DENSE_RANK() when ties occur?',
          options: ['DENSE_RANK() throws an error', 'RANK() skips numbers after ties (1, 2, 2, 4), while DENSE_RANK() does not skip numbers (1, 2, 2, 3)', 'ROW_NUMBER() handles ties automatically', 'DENSE_RANK() only works on text columns'],
          correctIndex: 1,
          explanation: 'RANK() produces gaps in the sequence after tied values, whereas DENSE_RANK() maintains a continuous 1, 2, 3 ranking sequence.',
        },
      ],
    },
  },

  {
    number: 7,
    title: 'Query Performance Engineering: Indexes, Execution Plans, and the Optimizer',
    description:
      'Writing correct SQL is the first skill. Writing fast SQL is the engineering skill that separates professionals. This module teaches you to think like a query optimizer: how indexes physically work, how to read execution plans to diagnose bottlenecks, how table statistics drive optimizer decisions, and what advanced techniques add to your performance toolkit.',
    learningObjective:
      'Diagnose and eliminate query performance bottlenecks by reading execution plans, designing targeted indexes, understanding how the query optimizer uses statistics, and applying advanced engine-level techniques to accelerate production workloads.',
    skillsGained: ['Index design', 'Execution plan analysis', 'Statistics management', 'Vectorized execution', 'Approximate query processing'],
    enterpriseApplications: [
      'Diagnosing and accelerating sub-second SLA queries in production OLTP & OLAP databases.',
      'Designing composite and covering index strategies for high-concurrency workloads.',
      'Leveraging approximate query engines (HyperLogLog) for real-time analytics over billions of rows.',
    ],
    summaryKeyTakeaways: [
      'B-Tree indexes speed up lookups by organizing key-pointer pairs in sorted leaf pages.',
      'EXPLAIN ANALYZE provides empirical execution plan trees showing actual vs estimated costs.',
      'Columnar storage engines use SIMD and vectorized execution to process millions of rows per second.',
    ],
    estimatedTime: '3 hrs 37 min (8 cards · avg 27.1 min)',
    prerequisiteModules: [1, 2, 3, 4, 5],
    difficulty: 'Advanced → Expert',
    difficultyRange: ['Advanced', 'Expert'],
    flashcards: [
      {
        learningOrder: 32,
        flashcardNumber: 'SQL-032',
        currentTitle: 'B-Tree Indexes: Internals',
        improvedTitle: 'How Indexes Actually Work: B-Tree Internals and Lookup Mechanics',
        difficulty: 'Advanced',
        learningGoal:
          'Understand the B-Tree data structure that underlies most database indexes: how leaf pages store sorted key-pointer pairs, how the optimizer performs binary tree traversal for index seeks, and when a full table scan is cheaper.',
        estimatedReadingTime: '24 min',
        prerequisiteFlashcards: ['SQL-004'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'b-tree-indexes-internals',
      },
      {
        learningOrder: 33,
        flashcardNumber: 'SQL-033',
        currentTitle: 'Advanced Indexing: Composite, Partial & Covering Indexes',
        improvedTitle: 'Accelerating SQL Queries with Composite, Partial, and Covering Index Strategies',
        difficulty: 'Advanced',
        learningGoal:
          'Design composite indexes following the ESR column order rule, create partial indexes that cover only a predicate-filtered subset, and build covering indexes that eliminate table heap lookups.',
        estimatedReadingTime: '25 min',
        prerequisiteFlashcards: ['SQL-032'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'advanced-indexing-composite-partial-covering',
      },
      {
        learningOrder: 34,
        flashcardNumber: 'SQL-034',
        currentTitle: 'Execution Plans: Reading EXPLAIN & EXPLAIN ANALYZE Trees',
        improvedTitle: 'Diagnosing Slow Queries with Confidence: Reading EXPLAIN and EXPLAIN ANALYZE',
        difficulty: 'Advanced',
        learningGoal:
          'Read EXPLAIN output to understand the estimated execution plan tree. Use EXPLAIN ANALYZE to compare estimated vs. actual row counts, identify full table scans, memory spills, and bad join choices from stale statistics.',
        estimatedReadingTime: '27 min',
        prerequisiteFlashcards: ['SQL-032', 'SQL-001'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'execution-plans-explain-analyze',
      },
      {
        learningOrder: 35,
        flashcardNumber: 'SQL-035',
        currentTitle: 'Table Statistics, Histograms & Parameter Sniffing',
        improvedTitle: 'Why the Query Optimizer Makes Bad Decisions: Statistics, Histograms, and Parameter Sniffing',
        difficulty: 'Expert',
        learningGoal:
          'Understand how the Cost-Based Optimizer uses column statistics and histograms to estimate row counts. Diagnose parameter sniffing bugs in SQL Server, and know when to ANALYZE tables to refresh stale statistics.',
        estimatedReadingTime: '30 min',
        prerequisiteFlashcards: ['SQL-034'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'table-statistics-histograms-parameter-sniffing',
      },
      {
        learningOrder: 36,
        flashcardNumber: 'SQL-036',
        currentTitle: 'Query Hints & Optimizer Overrides',
        improvedTitle: 'Overriding the Query Optimizer: When and How to Use Query Hints Safely',
        difficulty: 'Expert',
        learningGoal:
          'Apply query hints to force specific join strategies, index usage, or parallelism when the Cost-Based Optimizer consistently chooses a suboptimal plan. Understand why hints should be a last resort.',
        estimatedReadingTime: '28 min',
        prerequisiteFlashcards: ['SQL-034', 'SQL-035'],
        enterpriseImportance: 4,
        interviewImportance: 3,
        slug: 'query-hints-optimizer-overrides',
      },
      {
        learningOrder: 37,
        flashcardNumber: 'SQL-037',
        currentTitle: 'Vectorized Execution & SIMD',
        improvedTitle: 'Why Modern Databases Process Millions of Rows Per Second: Vectorized Execution and SIMD',
        difficulty: 'Expert',
        learningGoal:
          'Understand how columnar engines (DuckDB, Snowflake, BigQuery) use SIMD CPU instructions to process entire vectors of column data in a single CPU operation, achieving orders-of-magnitude speedups.',
        estimatedReadingTime: '28 min',
        prerequisiteFlashcards: ['SQL-034'],
        enterpriseImportance: 4,
        interviewImportance: 3,
        slug: 'vectorized-execution-simd',
      },
      {
        learningOrder: 38,
        flashcardNumber: 'SQL-038',
        currentTitle: 'Approximate Query Processing: HyperLogLog',
        improvedTitle: 'Trading Exact Answers for Speed: Approximate Query Processing and HyperLogLog',
        difficulty: 'Expert',
        learningGoal:
          'Use probabilistic data structures like HyperLogLog for sub-second approximate COUNT DISTINCT over billions of rows. Understand acceptable error bounds and when approximate answers are sufficient.',
        estimatedReadingTime: '30 min',
        prerequisiteFlashcards: ['SQL-037', 'SQL-015'],
        enterpriseImportance: 4,
        interviewImportance: 3,
        slug: 'approximate-query-processing-hyperloglog',
      },
      {
        learningOrder: 39,
        flashcardNumber: 'SQL-039',
        currentTitle: 'Temporary Tables vs. Table Variables vs. CTEs',
        improvedTitle: 'Choosing the Right Intermediate Storage: Temp Tables, Table Variables, and CTEs',
        difficulty: 'Advanced',
        learningGoal:
          'Compare the performance, scope, and optimizer behavior of temporary tables (materialized, support indexes), table variables (limited statistics), and CTEs (inlined or fence depending on engine).',
        estimatedReadingTime: '25 min',
        prerequisiteFlashcards: ['SQL-019', 'SQL-034'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'temporary-tables-vs-table-variables-vs-ctes',
      },
    ],
    quiz: {
      title: 'Module 7 Knowledge Assessment',
      description: 'Test your understanding of B-Tree indexing, EXPLAIN plan analysis, and query optimization.',
      questions: [
        {
          id: 'q7-1',
          question: 'What is the "ESR Rule" for composite index column ordering?',
          options: ['Equality, Sort, Range', 'Execution, Storage, Read', 'Evaluate, Select, Return', 'Entity, Schema, Relation'],
          correctIndex: 0,
          explanation: 'The ESR rule states that composite index columns should be ordered: Equality predicates first, Sort columns second, Range predicates last.',
        },
      ],
    },
  },

  {
    number: 8,
    title: 'Data Warehouse Design: Modeling, Architecture, and Storage',
    description:
      'Data engineering is not just about querying data — it is about designing the systems that store and serve it. This module teaches you the core data warehouse modeling patterns used in production: Star Schemas, Data Vault, SCDs, Medallion Architecture, and Slowly Changing Dimensions. Think of this as your introduction to the engineering discipline of analytical data modeling.',
    learningObjective:
      'Design production-grade data warehouse schemas using Star Schema, Data Vault, and SCD patterns. Select the right storage model, partitioning strategy, and architectural layer for each data engineering use case.',
    skillsGained: ['Dimensional modeling', 'SCD design', 'Data Vault', 'Medallion architecture', 'Storage model selection', 'Micro-partition optimization'],
    enterpriseApplications: [
      'Architecting Kimball Star Schemas, Data Vault 2.0 hubs/links, and Lakehouse Medallion layers.',
      'Tracking customer state history with Slowly Changing Dimensions (SCD Type 2).',
      'Optimizing Snowflake and BigQuery data storage with micro-partitions and clustering keys.',
    ],
    summaryKeyTakeaways: [
      'Fact tables measure quantitative business events; Dimension tables provide descriptive context.',
      'SCD Type 2 retains full history by creating new versioned records with effective date ranges.',
      'Medallion Architecture organizes data into Bronze (raw), Silver (cleansed), and Gold (aggregated) layers.',
    ],
    estimatedTime: '4 hrs 15 min (10 cards · avg 25.5 min)',
    prerequisiteModules: [2, 3],
    difficulty: 'Advanced → Expert',
    difficultyRange: ['Intermediate', 'Advanced', 'Expert'],
    flashcards: [
      {
        learningOrder: 40,
        flashcardNumber: 'SQL-040',
        currentTitle: 'Fact vs. Dimension Tables',
        improvedTitle: 'The Building Blocks of Analytical Data Warehouses: Fact Tables vs. Dimension Tables',
        difficulty: 'Intermediate',
        learningGoal:
          'Distinguish facts (quantitative measurements) from dimensions (descriptive context). Understand grain definition, additive vs. semi-additive vs. non-additive facts, and how to correctly join them.',
        estimatedReadingTime: '20 min',
        prerequisiteFlashcards: ['SQL-004', 'SQL-008'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'fact-vs-dimension-tables',
      },
      {
        learningOrder: 41,
        flashcardNumber: 'SQL-041',
        currentTitle: 'Star Schema vs. Snowflake Schema: Data Warehouse Modeling',
        improvedTitle: 'Designing for BI Performance: Star Schema vs. Snowflake Schema Trade-Offs',
        difficulty: 'Intermediate',
        learningGoal:
          'Compare star schemas (denormalized, 1-hop joins, fast reads) to snowflake schemas (normalized hierarchies, complex joins). Understand why columnar warehouses strongly prefer star schemas.',
        estimatedReadingTime: '21 min',
        prerequisiteFlashcards: ['SQL-040'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'star-schema-vs-snowflake-schema',
      },
      {
        learningOrder: 42,
        flashcardNumber: 'SQL-042',
        currentTitle: 'SCD Type 1 vs. Type 2 vs. Type 3',
        improvedTitle: 'Tracking History in Dimensional Data: SCD Type 1, Type 2, and Type 3 Strategies',
        difficulty: 'Advanced',
        learningGoal:
          'Implement Slowly Changing Dimension patterns: Type 1 (overwrite), Type 2 (row versioning with effective dates and surrogate keys), and Type 3 (previous value column). Choose the right strategy based on reporting requirements.',
        estimatedReadingTime: '26 min',
        prerequisiteFlashcards: ['SQL-041', 'SQL-005'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'scd-type-1-vs-type-2-vs-type-3',
      },
      {
        learningOrder: 43,
        flashcardNumber: 'SQL-043',
        currentTitle: 'Advanced Dimensional Modeling: Bridge Tables',
        improvedTitle: 'Solving Many-to-Many Relationships in Star Schemas with Bridge Tables',
        difficulty: 'Advanced',
        learningGoal:
          'Design bridge tables to resolve many-to-many relationships between fact and dimension tables. Implement weighting factors for proportional metric allocation.',
        estimatedReadingTime: '25 min',
        prerequisiteFlashcards: ['SQL-041', 'SQL-013'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'advanced-dimensional-modeling-bridge-tables',
      },
      {
        learningOrder: 44,
        flashcardNumber: 'SQL-044',
        currentTitle: 'Data Vault 2.0: Hubs, Links & Satellites',
        improvedTitle: 'Building Audit-Ready, Agile Data Warehouses with Data Vault 2.0 Modeling',
        difficulty: 'Expert',
        learningGoal:
          'Understand the Data Vault 2.0 architecture: Hubs (business key entities), Links (relationships), and Satellites (descriptive attributes with history). Know when Data Vault is superior over Kimball.',
        estimatedReadingTime: '30 min',
        prerequisiteFlashcards: ['SQL-041', 'SQL-042'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'data-vault-2-hubs-links-satellites',
      },
      {
        learningOrder: 45,
        flashcardNumber: 'SQL-045',
        currentTitle: 'Medallion Architecture: Bronze, Silver & Gold',
        improvedTitle: 'Structuring Your Data Lakehouse: Bronze, Silver, and Gold Medallion Layers',
        difficulty: 'Advanced',
        learningGoal:
          'Design a Medallion-layered data lakehouse: Bronze (raw ingestion), Silver (cleaned and conformed), Gold (business-ready aggregated marts). Understand the engineering contract each layer provides.',
        estimatedReadingTime: '23 min',
        prerequisiteFlashcards: ['SQL-041'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'medallion-architecture-bronze-silver-gold',
      },
      {
        learningOrder: 46,
        flashcardNumber: 'SQL-046',
        currentTitle: 'Storage Models: Row vs. Columnar',
        improvedTitle: 'Why Columnar Storage Dominates Analytics: Row vs. Columnar Storage Models',
        difficulty: 'Advanced',
        learningGoal:
          'Understand how row-oriented storage is optimized for transactional reads/writes, while columnar storage (Parquet, ORC) is optimized for analytical aggregations by minimizing I/O to only the columns scanned.',
        estimatedReadingTime: '23 min',
        prerequisiteFlashcards: ['SQL-040'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'storage-models-row-vs-columnar',
      },
      {
        learningOrder: 47,
        flashcardNumber: 'SQL-047',
        currentTitle: 'Table Partitioning & Sharding',
        improvedTitle: 'Partitioning Tables for Massive Scale: Partition Pruning and Horizontal Sharding',
        difficulty: 'Advanced',
        learningGoal:
          'Implement table partitioning by date, range, or list to enable partition pruning. Understand horizontal sharding for distributing write load across multiple database servers.',
        estimatedReadingTime: '24 min',
        prerequisiteFlashcards: ['SQL-046', 'SQL-004'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'table-partitioning-sharding',
      },
      {
        learningOrder: 48,
        flashcardNumber: 'SQL-048',
        currentTitle: "Micro-Partitions & Clustering Keys",
        improvedTitle: "Maximizing Snowflake Query Speed with Micro-Partitions and Clustering Keys",
        difficulty: 'Expert',
        learningGoal:
          "Understand Snowflake's micro-partition architecture (16MB immutable files with per-column min/max metadata), how the optimizer uses this metadata for pruning, and when to define clustering keys.",
        estimatedReadingTime: '31 min',
        prerequisiteFlashcards: ['SQL-047', 'SQL-046'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'micro-partitions-clustering-keys',
      },
      {
        learningOrder: 49,
        flashcardNumber: 'SQL-049',
        currentTitle: 'Advanced Warehouse Patterns: Late-Arriving Dimensions',
        improvedTitle: 'Handling Data That Arrives Out of Order: Late-Arriving Dimension Design Patterns',
        difficulty: 'Expert',
        learningGoal:
          'Design warehouse pipelines that correctly handle late-arriving dimension records — facts that reference a dimension key that does not yet exist in the warehouse. Implement retroactive SCD updates and inferred member placeholders.',
        estimatedReadingTime: '32 min',
        prerequisiteFlashcards: ['SQL-042', 'SQL-045'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'advanced-warehouse-patterns-late-arriving-dimensions',
      },
    ],
    quiz: {
      title: 'Module 8 Knowledge Assessment',
      description: 'Evaluate your dimensional modeling, Data Vault, and lakehouse architecture skills.',
      questions: [
        {
          id: 'q8-1',
          question: 'In Data Vault 2.0 modeling, what component represents core business entities (e.g., Customer, Account)?',
          options: ['Satellite', 'Hub', 'Link', 'Bridge'],
          correctIndex: 1,
          explanation: 'Hubs store unique business keys, Links represent relationships, and Satellites store context and history.',
        },
      ],
    },
  },

  {
    number: 9,
    title: 'Production Data Pipelines: DML Patterns, Transactions, and Governance',
    description:
      'Writing a query that works in development is only the beginning. This module covers the engineering patterns that keep data systems reliable, correct, and auditable in production: UPSERT and MERGE operations for idempotent loads, MVCC concurrency for zero-downtime reads, views and materialized views for serving data efficiently, automated data quality checks, and the security controls that protect sensitive data at the database layer.',
    learningObjective:
      'Operate production SQL data pipelines with confidence: implement idempotent MERGE/UPSERT patterns, manage concurrent access safely with MVCC, serve data through appropriate view types, automate data quality validation, and enforce security policies at the database engine level.',
    skillsGained: ['UPSERT/MERGE', 'MVCC concurrency', 'View design', 'Data quality automation', 'SQL security', 'String processing'],
    enterpriseApplications: [
      'Building idempotent automated ETL/ELT pipelines with atomic MERGE/UPSERT statements.',
      'Enforcing GDPR/HIPAA compliance using Row-Level Security and dynamic column masking.',
      'Preventing read/write lock contention in high-concurrency web applications using MVCC.',
    ],
    summaryKeyTakeaways: [
      'MERGE atomically inserts, updates, and deletes records to ensure idempotent pipeline runs.',
      'MVCC maintains multiple row versions on disk so readers never block writers and writers never block readers.',
      'Automated SQL data quality checks validate completeness, uniqueness, and referential integrity.',
    ],
    estimatedTime: '3 hrs 38 min (8 cards · avg 27.3 min)',
    prerequisiteModules: [2, 3, 8],
    difficulty: 'Advanced → Expert',
    difficultyRange: ['Intermediate', 'Advanced', 'Expert'],
    flashcards: [
      {
        learningOrder: 50,
        flashcardNumber: 'SQL-050',
        currentTitle: 'MERGE & UPSERT Patterns',
        improvedTitle: 'Idempotent Data Loading with MERGE: Insert-Update-Delete in a Single Atomic Operation',
        difficulty: 'Advanced',
        learningGoal:
          'Implement MERGE (UPSERT) statements that atomically insert new rows, update existing rows, and optionally delete removed rows in a single idempotent operation across BigQuery, PostgreSQL, and SQL Server.',
        estimatedReadingTime: '26 min',
        prerequisiteFlashcards: ['SQL-006', 'SQL-008', 'SQL-042'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'merge-upsert-patterns',
      },
      {
        learningOrder: 51,
        flashcardNumber: 'SQL-051',
        currentTitle: 'MVCC: Concurrency & Isolation Levels',
        improvedTitle: 'Zero-Downtime Reads Under Concurrent Writes: How MVCC and Isolation Levels Work',
        difficulty: 'Expert',
        learningGoal:
          'Understand Multi-Version Concurrency Control: how row versioning allows reads and writes to proceed concurrently without locking. Know the four SQL isolation levels and the anomalies each prevents.',
        estimatedReadingTime: '32 min',
        prerequisiteFlashcards: ['SQL-006'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'mvcc-concurrency-isolation-levels',
      },
      {
        learningOrder: 52,
        flashcardNumber: 'SQL-052',
        currentTitle: 'Views vs. Materialized Views',
        improvedTitle: 'Serving Data Efficiently: When to Use Views vs. Materialized Views',
        difficulty: 'Advanced',
        learningGoal:
          'Distinguish logical views (virtual, query-rewrite) from materialized views (physically cached result sets). Know when to materialize for performance and how to schedule refreshes.',
        estimatedReadingTime: '23 min',
        prerequisiteFlashcards: ['SQL-019', 'SQL-034'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'views-vs-materialized-views',
      },
      {
        learningOrder: 53,
        flashcardNumber: 'SQL-053',
        currentTitle: 'Data Quality: SQL Checks & Automated Testing',
        improvedTitle: 'Automating Data Quality at Scale: SQL-Based Checks, Assertions, and Test Frameworks',
        difficulty: 'Advanced',
        learningGoal:
          'Write SQL-based data quality checks for completeness, uniqueness, referential integrity, range validity, and distribution anomalies. Integrate with dbt tests and CI/CD pipeline gates.',
        estimatedReadingTime: '27 min',
        prerequisiteFlashcards: ['SQL-006', 'SQL-015', 'SQL-019'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'data-quality-sql-checks-automated-testing',
      },
      {
        learningOrder: 54,
        flashcardNumber: 'SQL-054',
        currentTitle: 'SQL Security: Row-Level Security (RLS) & Column Dynamic Data Masking',
        improvedTitle: 'Enforcing Data Privacy at the Database Layer: Row-Level Security and Column Masking',
        difficulty: 'Expert',
        learningGoal:
          'Implement Row-Level Security policies that auto-filter data by tenant, role, or department. Apply Dynamic Column Data Masking to obfuscate PII. Understand SARGability requirements to keep RLS predicates performant.',
        estimatedReadingTime: '33 min',
        prerequisiteFlashcards: ['SQL-006', 'SQL-032'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'sql-security-row-level-column-masking',
      },
      {
        learningOrder: 55,
        flashcardNumber: 'SQL-055',
        currentTitle: 'String Manipulation & Regex Pattern Matching',
        improvedTitle: 'Parsing and Transforming Text Data in SQL: String Functions and Regular Expressions',
        difficulty: 'Intermediate',
        learningGoal:
          'Use SQL string functions (SUBSTRING, REPLACE, TRIM, SPLIT_PART, CONCAT) and regular expressions to parse, clean, and transform raw text data from logs, emails, and free-form fields.',
        estimatedReadingTime: '20 min',
        prerequisiteFlashcards: ['SQL-007'],
        enterpriseImportance: 4,
        interviewImportance: 4,
        slug: 'string-manipulation-regex-pattern-matching',
      },
      {
        learningOrder: 56,
        flashcardNumber: 'SQL-056',
        currentTitle: 'Data Shuffling & Network I/O',
        improvedTitle: 'Why Distributed SQL Joins Are Expensive: Data Shuffling and Network I/O in MPP Engines',
        difficulty: 'Expert',
        learningGoal:
          'Understand how Massively Parallel Processing engines redistribute data across compute nodes during hash joins — and why large shuffles are the primary cause of warehouse compute cost spikes.',
        estimatedReadingTime: '28 min',
        prerequisiteFlashcards: ['SQL-046', 'SQL-034'],
        enterpriseImportance: 5,
        interviewImportance: 4,
        slug: 'data-shuffling-network-io',
      },
      {
        learningOrder: 57,
        flashcardNumber: 'SQL-057',
        currentTitle: 'Zero-Copy Cloning & Data Sharing',
        improvedTitle: 'Instant Database Clones Without Storage Cost: Zero-Copy Cloning and Secure Data Sharing',
        difficulty: 'Expert',
        learningGoal:
          'Use Snowflake Zero-Copy Cloning to create instant, storage-efficient database/table clones for development and testing. Implement Snowflake Secure Data Sharing to share live data with external consumers.',
        estimatedReadingTime: '29 min',
        prerequisiteFlashcards: ['SQL-046', 'SQL-047'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'zero-copy-cloning-data-sharing',
      },
    ],
    quiz: {
      title: 'Module 9 Knowledge Assessment',
      description: 'Validate your knowledge of pipeline idempotency, MVCC concurrency, and data security.',
      questions: [
        {
          id: 'q9-1',
          question: 'What core phrase describes MVCC concurrency mechanics?',
          options: ['Readers block Writers', 'Writers block Readers', 'Readers do not block Writers, and Writers do not block Readers', 'All transactions lock the table'],
          correctIndex: 2,
          explanation: 'MVCC maintains row version snapshots so concurrent reads and writes proceed simultaneously without locking.',
        },
      ],
    },
  },

  {
    number: 10,
    title: 'Real-Time Data Engineering: CDC, Streaming, and Modern Patterns',
    description:
      'The final module covers the frontier of modern data engineering: how to move beyond batch pipelines and capture, process, and serve data in real time. You will learn how Change Data Capture extracts mutations directly from database write-ahead logs, how to architect real-time OLTP-to-lakehouse replication pipelines, and how to validate data quality in streaming contexts.',
    learningObjective:
      'Design real-time data replication architectures using Change Data Capture from OLTP databases into data lakehouses, without impacting operational database performance.',
    skillsGained: ['Change Data Capture', 'WAL-based replication', 'Debezium', 'Real-time lakehouse ingestion'],
    enterpriseApplications: [
      'Replicating production OLTP databases (Postgres/MySQL) to cloud lakehouses in real time.',
      'Capturing database deletes and intermediate updates with zero query load on operational databases.',
      'Powering real-time fraud detection and operational dashboards using Debezium and Kafka.',
    ],
    summaryKeyTakeaways: [
      'Change Data Capture (CDC) tails Write-Ahead Logs to extract mutations without table lock overhead.',
      'Debezium streams structured before/after payloads to Kafka message brokers.',
      'Lakehouse engines process CDC streams into Bronze tables using idempotent MERGE and tombstone handling.',
    ],
    estimatedTime: '35 min (1 card · avg 35 min)',
    prerequisiteModules: [2, 8, 9],
    difficulty: 'Expert',
    difficultyRange: ['Expert'],
    flashcards: [
      {
        learningOrder: 58,
        flashcardNumber: 'SQL-058',
        currentTitle: 'Change Data Capture (CDC) & Stream Processing with Debezium',
        improvedTitle: 'Real-Time OLTP-to-Lakehouse Replication: Change Data Capture with Debezium and Kafka',
        difficulty: 'Expert',
        learningGoal:
          'Understand how Debezium tails PostgreSQL/MySQL Write-Ahead Logs to emit structured row-level change events to Kafka topics. Design a complete CDC pipeline: source database → Debezium → Kafka → Bronze Lakehouse.',
        estimatedReadingTime: '35 min',
        prerequisiteFlashcards: ['SQL-006', 'SQL-045', 'SQL-050', 'SQL-051'],
        enterpriseImportance: 5,
        interviewImportance: 5,
        slug: 'cdc-stream-processing-debezium',
      },
    ],
    quiz: {
      title: 'Module 10 Knowledge Assessment',
      description: 'Test your understanding of Change Data Capture, Debezium, and streaming ingestion.',
      questions: [
        {
          id: 'q10-1',
          question: 'Why is log-based CDC superior to query-based batch polling (e.g. WHERE updated_at > ...)?',
          options: [
            'Log-based CDC executes faster SELECT queries',
            'Log-based CDC tails write-ahead logs with zero query load, captures deletes (op: d), and records all intermediate updates',
            'Batch polling is unsupported in cloud warehouses',
            'Log-based CDC requires no database permissions',
          ],
          correctIndex: 1,
          explanation: 'Log-based CDC reads binary transaction logs directly, avoiding operational table scans while capturing deletes and all intermediate state mutations.',
        },
      ],
    },
  },
];

export const curriculumMeta = {
  title: 'SQL for Data Engineers',
  subtitle: 'Structured Learning Experience',
  totalModules: 10,
  totalFlashcards: 58,
  totalHours: '~23.2 hrs (1,391 min)',
  level: 'Beginner → Expert',
  schedule: '5 weeks · ~4.5 hrs/week',
};
