// Utility functions for Pesantren Digital Pro

/**
 * Format number to Indonesian Rupiah currency
 * @param {number} amount - The amount to format
 * @param {boolean} showSymbol - Whether to show Rp symbol
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, showSymbol = true) => {
  const formatted = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

  return showSymbol ? `Rp ${formatted}` : formatted;
};

/**
 * Format date to Indonesian locale
 * @param {string|Date} date - The date to format
 * @param {string} format - Format type: 'full', 'short', 'time', 'datetime'
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = "short") => {
  const d = new Date(date);

  const options = {
    full: { weekday: "long", year: "numeric", month: "long", day: "numeric" },
    short: { day: "numeric", month: "short", year: "numeric" },
    time: { hour: "2-digit", minute: "2-digit" },
    datetime: {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  };

  return d.toLocaleDateString("id-ID", options[format] || options.short);
};

/**
 * Format relative time (e.g., "2 jam yang lalu")
 * @param {string|Date} date - The date to compare
 * @returns {string} Relative time string
 */
export const formatRelativeTime = (date) => {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Baru saja";
  if (diffMins < 60) return `${diffMins} menit yang lalu`;
  if (diffHours < 24) return `${diffHours} jam yang lalu`;
  if (diffDays < 7) return `${diffDays} hari yang lalu`;

  return formatDate(date, "short");
};

/**
 * Get status badge color class
 * @param {string} status - Status value
 * @returns {string} CSS class for badge
 */
export const getStatusColor = (status) => {
  const colors = {
    sukses: "badge-success",
    berhasil: "badge-success",
    aktif: "badge-success",
    pending: "badge-warning",
    menunggu: "badge-warning",
    gagal: "badge-danger",
    error: "badge-danger",
    nonaktif: "badge-danger",
  };

  return colors[status?.toLowerCase()] || "badge-info";
};

/**
 * Get transaction type indicator
 * @param {string} type - Transaction type (debit/kredit)
 * @returns {object} Object with color and prefix
 */
export const getTransactionStyle = (type) => {
  if (type === "kredit" || type === "credit") {
    return { color: "text-green-600", prefix: "+", bgColor: "bg-green-50" };
  }
  return { color: "text-red-600", prefix: "-", bgColor: "bg-red-50" };
};

/**
 * Calculate progress percentage
 * @param {number} current - Current value
 * @param {number} total - Total value
 * @returns {number} Percentage (0-100)
 */
export const calculateProgress = (current, total) => {
  if (total === 0) return 0;
  return Math.min(Math.round((current / total) * 100), 100);
};

/**
 * Generate initials from name
 * @param {string} name - Full name
 * @returns {string} Initials (max 2 characters)
 */
export const getInitials = (name) => {
  if (!name) return "??";
  const words = name.trim().split(" ");
  if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid email
 */
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

/**
 * Generate random ID
 * @param {string} prefix - ID prefix
 * @returns {string} Random ID
 */
export const generateId = (prefix = "ID") => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}-${timestamp}-${random}`.toUpperCase();
};

/**
 * Get greeting based on time of day
 * @returns {string} Greeting message
 */
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Selamat Pagi";
  if (hour < 15) return "Selamat Siang";
  if (hour < 18) return "Selamat Sore";
  return "Selamat Malam";
};

/**
 * Get rating label based on score
 * @param {number} score - Score value (0-100)
 * @returns {object} Rating label and color
 */
export const getRating = (score) => {
  if (score >= 90)
    return {
      label: "Sangat Baik",
      color: "text-green-600",
      badge: "badge-success",
    };
  if (score >= 80)
    return { label: "Baik", color: "text-green-500", badge: "badge-success" };
  if (score >= 70)
    return { label: "Cukup", color: "text-yellow-600", badge: "badge-warning" };
  if (score >= 60)
    return {
      label: "Kurang",
      color: "text-orange-600",
      badge: "badge-warning",
    };
  return {
    label: "Perlu Bimbingan",
    color: "text-red-600",
    badge: "badge-danger",
  };
};

/**
 * Group transactions by date
 * @param {Array} transactions - Array of transactions
 * @returns {Object} Grouped transactions
 */
export const groupTransactionsByDate = (transactions) => {
  return transactions.reduce((groups, transaction) => {
    const date = new Date(transaction.tanggal).toDateString();
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(transaction);
    return groups;
  }, {});
};

/**
 * Calculate total spending by category
 * @param {Array} transactions - Array of transactions
 * @returns {Array} Categories with totals
 */
export const calculateSpendingByCategory = (transactions) => {
  const categories = {};

  transactions
    .filter((t) => t.tipe === "debit")
    .forEach((t) => {
      if (!categories[t.kategori]) {
        categories[t.kategori] = 0;
      }
      categories[t.kategori] += t.nominal;
    });

  const total = Object.values(categories).reduce((sum, val) => sum + val, 0);

  return Object.entries(categories).map(([kategori, nominal]) => ({
    kategori,
    nominal,
    persentase: total > 0 ? Math.round((nominal / total) * 100) : 0,
  }));
};
