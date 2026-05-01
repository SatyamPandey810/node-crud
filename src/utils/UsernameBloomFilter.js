// utils/UsernameBloomFilter.js
const { BloomFilter } = require('bloom-filters');

class UsernameBloomFilter {
    constructor() {
        // Capacity: Expected number of users (you can increase later)
        // Error Rate: 0.01 = 1% false positive rate (good balance for most apps)
        this.filter = new BloomFilter(200000, 0.01);
        this.initialized = false;
    }

    /**
     * Load all existing usernames from PostgreSQL into Bloom Filter
     * Call this once when your server starts
     */
    async initialize(pool) {
        if (this.initialized) return;

        try {
            console.log('Initializing Username Bloom Filter from PostgreSQL...');

            const result = await pool.query('SELECT username FROM users WHERE username IS NOT NULL');

            result.rows.forEach((row) => {
                if (row.username) {
                    this.filter.add(row.username.toLowerCase().trim());
                }
            });

            this.initialized = true;
            console.log(`Bloom Filter initialized successfully with ${result.rows.length} usernames`);
        } catch (error) {
            console.error('Failed to initialize Bloom Filter:', error);
            throw error;
        }
    }

    /**
     * Fast check: Returns true if username might exist
     */
    mightExist(username) {
        if (!username) return false;
        return this.filter.has(username.toLowerCase().trim());
    }

    /**
     * Add username to Bloom Filter (Call ONLY after successful insert into DB)
     */
    add(username) {
        if (username) {
            this.filter.add(username.toLowerCase().trim());
        }
    }

    getStats() {
        return {
            initialized: this.initialized,
            capacity: '200,000',
            errorRate: '1%'
        };
    }
}

// Export as singleton
export default new UsernameBloomFilter();