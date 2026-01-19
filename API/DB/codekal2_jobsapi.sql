-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Jan 19, 2026 at 05:23 PM
-- Server version: 10.11.14-MariaDB-cll-lve
-- PHP Version: 8.4.16

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `codekal2_jobsapi`
--

-- --------------------------------------------------------

--
-- Table structure for table `app_jobs`
--

CREATE TABLE `app_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `bids`
--

CREATE TABLE `bids` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `job_id` bigint(20) UNSIGNED NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `timeline` int(11) NOT NULL,
  `proposal` text NOT NULL,
  `status` enum('pending','accepted','rejected') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bids`
--

INSERT INTO `bids` (`id`, `user_id`, `job_id`, `amount`, `timeline`, `proposal`, `status`, `created_at`, `updated_at`) VALUES
(1, 10, 1, 100000.00, 6, 'I am an experienced developer', 'pending', '2026-01-13 16:04:58', '2026-01-13 16:04:58'),
(2, 10, 1, 100000.00, 6, 'I am an experienced developer', 'pending', '2026-01-13 16:06:46', '2026-01-13 16:06:46'),
(3, 10, 1, 100000.00, 6, 'I am an experienced developer', 'pending', '2026-01-13 16:07:37', '2026-01-13 16:07:37'),
(4, 10, 1, 100000.00, 6, 'I am an experienced developer', 'pending', '2026-01-13 16:10:34', '2026-01-13 16:10:34'),
(5, 10, 1, 100000.00, 6, 'I am an experienced developer', 'pending', '2026-01-13 16:14:09', '2026-01-13 16:14:09'),
(6, 10, 1, 107150.00, 12, 'I am the best dev around', 'pending', '2026-01-13 17:35:55', '2026-01-13 17:35:55'),
(7, 16, 1, 100550.00, 11, 'I will deliver', 'pending', '2026-01-14 10:55:11', '2026-01-14 10:55:11');

-- --------------------------------------------------------

--
-- Table structure for table `blog_categories`
--

CREATE TABLE `blog_categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blog_categories`
--

INSERT INTO `blog_categories` (`id`, `name`, `slug`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Tourism', 'tourism', 'This is a Tourism category', '2026-01-01 21:48:17', '2026-01-01 21:48:17'),
(2, 'Technology', 'technology', 'Technology category', '2026-01-01 21:49:19', '2026-01-03 11:53:08'),
(3, 'Sports', 'sports', 'This is a new sports category', '2026-01-03 11:54:52', '2026-01-03 11:54:52');

-- --------------------------------------------------------

--
-- Table structure for table `blog_comments`
--

CREATE TABLE `blog_comments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `blog_post_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `guest_name` varchar(255) DEFAULT NULL,
  `guest_email` varchar(255) DEFAULT NULL,
  `content` text NOT NULL,
  `approved` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `parent_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blog_comments`
--

INSERT INTO `blog_comments` (`id`, `blog_post_id`, `user_id`, `guest_name`, `guest_email`, `content`, `approved`, `created_at`, `updated_at`, `parent_id`) VALUES
(1, 2, NULL, 'Anonymous', NULL, 'Interesting....', 1, '2026-01-03 23:26:45', '2026-01-03 23:28:37', NULL),
(2, 2, NULL, 'Anonymous', NULL, 'Cool', 1, '2026-01-03 23:48:02', '2026-01-04 00:22:41', 1),
(3, 2, NULL, 'Anonymous', NULL, 'So what\'s up', 1, '2026-01-03 23:48:22', '2026-01-04 00:26:38', 2),
(4, 2, NULL, 'Anonymous', NULL, 'Iko sawa', 1, '2026-01-03 23:49:44', '2026-01-04 00:32:26', 1),
(5, 2, NULL, 'Anonymous', NULL, 'Awesome', 1, '2026-01-03 23:53:39', '2026-01-04 00:32:25', 3),
(6, 2, NULL, 'Anonymous', NULL, 'I want to test levels', 1, '2026-01-03 23:54:05', '2026-01-04 00:04:39', 5),
(7, 2, NULL, 'Anonymous', NULL, 'Safiii', 1, '2026-01-03 23:57:52', '2026-01-04 00:04:11', 4),
(8, 2, NULL, 'Bazu', NULL, 'Nice one', 1, '2026-01-04 06:31:45', '2026-01-04 09:10:15', NULL),
(9, 2, NULL, 'Anonymous', NULL, 'swaaaa', 1, '2026-01-04 09:06:41', '2026-01-04 09:35:03', 3),
(10, 2, NULL, 'Anonymous', NULL, 'cool', 1, '2026-01-04 09:07:20', '2026-01-04 09:35:05', 3),
(11, 2, NULL, 'Anonymous', NULL, 'Safiii', 1, '2026-01-04 09:54:48', '2026-01-04 09:54:48', 3),
(12, 2, NULL, 'Anonymous', NULL, 'Well...', 1, '2026-01-04 09:59:41', '2026-01-04 09:59:41', 3),
(13, 2, NULL, 'Anonymous', NULL, 'Sasa itakuwaje', 1, '2026-01-04 10:00:13', '2026-01-04 10:00:13', 2),
(14, 2, NULL, 'Anonymous', NULL, 'I am impressed too', 1, '2026-01-04 10:40:23', '2026-01-04 10:40:23', 8),
(15, 2, NULL, 'Anonymous', NULL, 'Cool', 1, '2026-01-04 10:40:53', '2026-01-04 10:40:53', 8),
(16, 2, NULL, 'Anonymous', NULL, 'Nice onee', 1, '2026-01-04 10:46:58', '2026-01-04 10:46:58', 3),
(17, 2, NULL, 'Anonymous', NULL, 'Alright', 1, '2026-01-04 10:47:33', '2026-01-04 10:47:33', 2),
(18, 2, NULL, 'Anonymous', NULL, 'Added', 1, '2026-01-04 10:48:03', '2026-01-04 10:48:03', 3),
(19, 2, NULL, 'Anonymous', NULL, 'Awesome...', 1, '2026-01-04 10:54:27', '2026-01-04 10:54:27', 3),
(20, 2, NULL, 'Anonymous', NULL, 'Cool', 1, '2026-01-04 10:55:46', '2026-01-04 10:55:46', 3),
(21, 2, NULL, 'Anonymous', NULL, 'fdffdf', 1, '2026-01-04 11:01:15', '2026-01-04 11:01:15', 3),
(22, 2, NULL, 'Anonymous', NULL, 'Dada', 1, '2026-01-04 11:01:37', '2026-01-04 11:01:37', 1),
(23, 2, NULL, 'Anonymous', NULL, 'Fine fine', 1, '2026-01-04 11:05:02', '2026-01-04 11:05:02', 3),
(24, 2, NULL, 'Anonymous', NULL, 'Narudish hii', 1, '2026-01-04 11:05:27', '2026-01-04 11:05:27', 13),
(25, 2, NULL, 'Anonymous', NULL, 'Kweli kweli', 1, '2026-01-04 11:05:42', '2026-01-04 11:05:42', 17),
(26, 2, NULL, 'Anonymous', NULL, 'Fine fine', 1, '2026-01-04 11:05:53', '2026-01-04 11:28:33', 4),
(27, 2, NULL, 'Anonymous', NULL, 'Cool', 1, '2026-01-15 21:18:37', '2026-01-15 21:18:37', 14);

-- --------------------------------------------------------

--
-- Table structure for table `blog_posts`
--

CREATE TABLE `blog_posts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` longtext DEFAULT NULL,
  `excerpt` text DEFAULT NULL,
  `content` longtext NOT NULL,
  `featured_image` varchar(255) DEFAULT NULL,
  `published` tinyint(1) NOT NULL DEFAULT 0,
  `published_at` timestamp NULL DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `category_id` bigint(20) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blog_posts`
--

INSERT INTO `blog_posts` (`id`, `title`, `slug`, `meta_title`, `meta_description`, `excerpt`, `content`, `featured_image`, `published`, `published_at`, `created_by`, `created_at`, `updated_at`, `category_id`) VALUES
(1, 'Why Visit Nairobi?', 'why-visit-nairobi', 'Why Visit Nairobi?', 'The only city in the world with a national park on its doorstep, Nairobi is the hub of East Africa and packed with unique attractions.Why Visit?The only capital...', 'Why Visit Nairobi?', '<p style=\"text-align: left;\">The only city in the world with a national park on its doorstep, Nairobi is the hub of East Africa and packed with unique attractions.</p><h3 style=\"text-align: left;\"><strong>Why Visit?</strong></h3><ul><li><p>The only capital city in the world which boasts a National Park.</p></li><li><p>Visit the renowned Karen Blixen Museum, the enchanting Giraffe Centre or embark on a tour of the Daphne Sheldrick Elephant Orphanage.</p></li><li><p>Delight in an afternoon of discovery at the Bomas of Kenya, which represents Kenya’s diverse array of ethnicities in the form of various crafts, dance and musical performances.</p></li></ul><h3 style=\"text-align: left;\"><strong>Climate</strong></h3><p style=\"text-align: left;\">Summer (November – March)<br>Min 20°C/68°F Max 34°C/94°F</p><p style=\"text-align: left;\">Winter (June – August)<br>Min 11°C/52°F Max 25°C/77°F</p>', 'https://www.andbeyond.com/wp-content/uploads/sites/5/giraffe-and-sky-line-nairobi.jpg', 1, '2026-01-01 13:18:09', 10, '2026-01-01 22:18:09', '2026-01-03 21:34:15', 1),
(2, 'Why Visit Nairobi?', 'why-visit-nairobi-1', 'Why Visit Nairobi?', 'The only city in the world with a national park on its doorstep, Nairobi is the hub of East Africa and packed with unique attractions.Why Visit?The only capital...', 'Why Visit Nairobi?', '<p style=\"text-align: left;\">The only city in the world with a national park on its doorstep, Nairobi is the hub of East Africa and packed with unique attractions.</p><h3 style=\"text-align: left;\">Why Visit?</h3><ul><li><p>The only capital city in the world which boasts a National Park.</p></li><li><p>Visit the renowned Karen Blixen Museum, the enchanting Giraffe Centre or embark on a tour of the Daphne Sheldrick Elephant Orphanage.</p></li><li><p>Delight in an afternoon of discovery at the Bomas of Kenya, which represents Kenya’s diverse array of ethnicities in the form of various crafts, dance and musical performances.</p></li></ul><h3 style=\"text-align: left;\">Climate</h3><p style=\"text-align: left;\">Summer (November – March)<br>Min 20°C/68°F Max 34°C/94°F</p><p style=\"text-align: left;\">Winter (June – August)<br>Min 11°C/52°F Max 25°C/77°F</p>', 'https://www.andbeyond.com/wp-content/uploads/sites/5/giraffe-and-sky-line-nairobi.jpg', 1, '2026-01-01 22:18:14', 10, '2026-01-01 22:18:14', '2026-01-03 12:22:48', 1);

-- --------------------------------------------------------

--
-- Table structure for table `blog_post_tag`
--

CREATE TABLE `blog_post_tag` (
  `blog_post_id` bigint(20) UNSIGNED NOT NULL,
  `blog_tag_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blog_post_tag`
--

INSERT INTO `blog_post_tag` (`blog_post_id`, `blog_tag_id`) VALUES
(1, 2),
(1, 6),
(2, 2),
(2, 3);

-- --------------------------------------------------------

--
-- Table structure for table `blog_tags`
--

CREATE TABLE `blog_tags` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blog_tags`
--

INSERT INTO `blog_tags` (`id`, `name`, `slug`, `created_at`, `updated_at`) VALUES
(1, 'africa', 'africa', '2026-01-01 06:37:44', '2026-01-03 21:14:46'),
(2, 'nairobi', 'nairobi', '2026-01-01 06:38:21', '2026-01-01 06:38:21'),
(3, 'wildlife', 'wildlife', '2026-01-01 21:50:34', '2026-01-01 21:50:34'),
(6, 'kanairo', 'kanairo', '2026-01-03 21:31:17', '2026-01-03 21:31:17');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cache`
--

INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('app-cache-041490e778bd3bec8ecf7621920156a6', 'i:1;', 1765214054),
('app-cache-041490e778bd3bec8ecf7621920156a6:timer', 'i:1765214053;', 1765214053),
('app-cache-c5d45e590efb5ee912f68f9060c3acef', 'i:2;', 1765143827),
('app-cache-c5d45e590efb5ee912f68f9060c3acef:timer', 'i:1765143826;', 1765143827),
('app-cache-spatie.permission.cache', 'a:3:{s:5:\"alias\";a:5:{s:1:\"a\";s:2:\"id\";s:1:\"b\";s:4:\"name\";s:1:\"c\";s:19:\"permission_group_id\";s:1:\"d\";s:10:\"guard_name\";s:1:\"r\";s:5:\"roles\";}s:11:\"permissions\";a:39:{i:0;a:5:{s:1:\"a\";i:1;s:1:\"b\";s:14:\"view_dashboard\";s:1:\"c\";s:1:\"6\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:5:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:8;}}i:1;a:5:{s:1:\"a\";i:2;s:1:\"b\";s:12:\"edit_profile\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:5:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:8;}}i:2;a:5:{s:1:\"a\";i:3;s:1:\"b\";s:10:\"view_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:7;i:3;i:8;}}i:3;a:5:{s:1:\"a\";i:4;s:1:\"b\";s:14:\"view_analytics\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:5:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:8;}}i:4;a:5:{s:1:\"a\";i:5;s:1:\"b\";s:10:\"view_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:5;a:5:{s:1:\"a\";i:6;s:1:\"b\";s:16:\"view_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:6;a:5:{s:1:\"a\";i:7;s:1:\"b\";s:14:\"view_campaigns\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:5:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:8;}}i:7;a:5:{s:1:\"a\";i:9;s:1:\"b\";s:21:\"view_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:8;a:5:{s:1:\"a\";i:10;s:1:\"b\";s:21:\"view_user_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:9;a:5:{s:1:\"a\";i:11;s:1:\"b\";s:12:\"view_rallies\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:5:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:8;}}i:10;a:5:{s:1:\"a\";i:12;s:1:\"b\";s:22:\"view_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:11;a:5:{s:1:\"a\";i:13;s:1:\"b\";s:16:\"create_campaigns\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:12;a:5:{s:1:\"a\";i:14;s:1:\"b\";s:14:\"edit_campaigns\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:13;a:5:{s:1:\"a\";i:15;s:1:\"b\";s:16:\"delete_campaigns\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:14;a:5:{s:1:\"a\";i:16;s:1:\"b\";s:24:\"create_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:15;a:5:{s:1:\"a\";i:17;s:1:\"b\";s:22:\"edit_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:16;a:5:{s:1:\"a\";i:18;s:1:\"b\";s:24:\"delete_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:17;a:5:{s:1:\"a\";i:19;s:1:\"b\";s:16:\"edit_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:18;a:5:{s:1:\"a\";i:20;s:1:\"b\";s:18:\"delete_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:19;a:5:{s:1:\"a\";i:21;s:1:\"b\";s:14:\"create_rallies\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:20;a:5:{s:1:\"a\";i:22;s:1:\"b\";s:12:\"edit_rallies\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:21;a:5:{s:1:\"a\";i:23;s:1:\"b\";s:14:\"delete_rallies\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:22;a:5:{s:1:\"a\";i:24;s:1:\"b\";s:12:\"create_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:23;a:5:{s:1:\"a\";i:25;s:1:\"b\";s:11:\"view_voters\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:24;a:5:{s:1:\"a\";i:26;s:1:\"b\";s:13:\"create_voters\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:25;a:5:{s:1:\"a\";i:27;s:1:\"b\";s:11:\"edit_voters\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:26;a:5:{s:1:\"a\";i:28;s:1:\"b\";s:13:\"delete_voters\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:27;a:5:{s:1:\"a\";i:29;s:1:\"b\";s:22:\"view_political_parties\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:28;a:5:{s:1:\"a\";i:30;s:1:\"b\";s:22:\"edit_political_parties\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:29;a:5:{s:1:\"a\";i:31;s:1:\"b\";s:24:\"create_political_parties\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:30;a:5:{s:1:\"a\";i:32;s:1:\"b\";s:24:\"delete_political_parties\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:31;a:5:{s:1:\"a\";i:33;s:1:\"b\";s:23:\"create_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:32;a:5:{s:1:\"a\";i:34;s:1:\"b\";s:21:\"edit_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:33;a:5:{s:1:\"a\";i:35;s:1:\"b\";s:23:\"delete_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:34;a:5:{s:1:\"a\";i:36;s:1:\"b\";s:12:\"create_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:35;a:5:{s:1:\"a\";i:37;s:1:\"b\";s:10:\"edit_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:36;a:5:{s:1:\"a\";i:38;s:1:\"b\";s:12:\"delete_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:37;a:5:{s:1:\"a\";i:39;s:1:\"b\";s:10:\"edit_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:2;i:1;i:7;}}i:38;a:5:{s:1:\"a\";i:40;s:1:\"b\";s:12:\"delete_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:2;i:1;i:7;}}}s:5:\"roles\";a:5:{i:0;a:3:{s:1:\"a\";i:1;s:1:\"b\";s:5:\"admin\";s:1:\"d\";s:7:\"sanctum\";}i:1;a:3:{s:1:\"a\";i:2;s:1:\"b\";s:10:\"politician\";s:1:\"d\";s:7:\"sanctum\";}i:2;a:3:{s:1:\"a\";i:4;s:1:\"b\";s:8:\"employee\";s:1:\"d\";s:7:\"sanctum\";}i:3;a:3:{s:1:\"a\";i:7;s:1:\"b\";s:10:\"superadmin\";s:1:\"d\";s:7:\"sanctum\";}i:4;a:3:{s:1:\"a\";i:8;s:1:\"b\";s:9:\"moderator\";s:1:\"d\";s:7:\"sanctum\";}}}', 1765380361),
('jobapp-cache-lv:v3.21.1:file:c7ecf346-laravel.log:ecf8427e:chunk:0', 'a:79:{i:1767305235;a:1:{s:5:\"ERROR\";a:1:{i:0;i:0;}}i:1767305253;a:1:{s:5:\"ERROR\";a:1:{i:1;i:36562;}}i:1767305374;a:1:{s:5:\"ERROR\";a:1:{i:2;i:53319;}}i:1767305594;a:1:{s:5:\"ERROR\";a:1:{i:3;i:89881;}}i:1767350337;a:1:{s:5:\"ERROR\";a:1:{i:4;i:106638;}}i:1767351891;a:1:{s:5:\"ERROR\";a:1:{i:5;i:106953;}}i:1767352086;a:1:{s:5:\"ERROR\";a:1:{i:6;i:118874;}}i:1767352139;a:1:{s:5:\"ERROR\";a:1:{i:7;i:130023;}}i:1767355931;a:1:{s:5:\"ERROR\";a:1:{i:8;i:141172;}}i:1767355932;a:1:{s:5:\"ERROR\";a:2:{i:9;i:154557;i:10;i:167942;}}i:1767355933;a:1:{s:5:\"ERROR\";a:1:{i:11;i:181327;}}i:1767355935;a:1:{s:5:\"ERROR\";a:1:{i:12;i:194712;}}i:1767355936;a:1:{s:5:\"ERROR\";a:1:{i:13;i:208097;}}i:1767387899;a:1:{s:4:\"INFO\";a:1:{i:14;i:221482;}}i:1767423294;a:1:{s:4:\"INFO\";a:1:{i:15;i:221575;}}i:1767434786;a:1:{s:4:\"INFO\";a:1:{i:16;i:221668;}}i:1767439773;a:1:{s:5:\"ERROR\";a:1:{i:17;i:221761;}}i:1767441313;a:1:{s:5:\"ERROR\";a:1:{i:18;i:229672;}}i:1767443527;a:1:{s:5:\"ERROR\";a:1:{i:19;i:255105;}}i:1767443528;a:1:{s:5:\"ERROR\";a:1:{i:20;i:279586;}}i:1767445158;a:1:{s:5:\"ERROR\";a:2:{i:21;i:304067;i:22;i:328548;}}i:1767477866;a:1:{s:5:\"ERROR\";a:1:{i:23;i:353029;}}i:1767477867;a:1:{s:5:\"ERROR\";a:1:{i:24;i:376295;}}i:1767479634;a:1:{s:5:\"ERROR\";a:1:{i:25;i:399561;}}i:1767479635;a:1:{s:5:\"ERROR\";a:1:{i:26;i:422827;}}i:1767479682;a:1:{s:5:\"ERROR\";a:1:{i:27;i:446093;}}i:1767479683;a:1:{s:5:\"ERROR\";a:1:{i:28;i:471985;}}i:1767481161;a:1:{s:5:\"ERROR\";a:1:{i:29;i:497877;}}i:1767482106;a:1:{s:5:\"ERROR\";a:1:{i:30;i:524268;}}i:1767482615;a:1:{s:5:\"ERROR\";a:1:{i:31;i:550647;}}i:1767626280;a:1:{s:5:\"ERROR\";a:1:{i:32;i:577130;}}i:1767626281;a:1:{s:5:\"ERROR\";a:1:{i:33;i:599662;}}i:1767626934;a:1:{s:5:\"ERROR\";a:1:{i:34;i:622194;}}i:1767626935;a:1:{s:5:\"ERROR\";a:1:{i:35;i:644726;}}i:1767635801;a:1:{s:5:\"ERROR\";a:1:{i:36;i:667258;}}i:1767635802;a:1:{s:5:\"ERROR\";a:1:{i:37;i:678112;}}i:1767635870;a:1:{s:5:\"ERROR\";a:1:{i:38;i:688966;}}i:1767635871;a:1:{s:5:\"ERROR\";a:1:{i:39;i:699891;}}i:1767635914;a:1:{s:5:\"ERROR\";a:2:{i:40;i:710816;i:41;i:721741;}}i:1767635994;a:1:{s:5:\"ERROR\";a:1:{i:42;i:732666;}}i:1767635995;a:1:{s:5:\"ERROR\";a:1:{i:43;i:759481;}}i:1767637144;a:1:{s:5:\"ERROR\";a:1:{i:44;i:786296;}}i:1767637145;a:1:{s:5:\"ERROR\";a:1:{i:45;i:813111;}}i:1767646506;a:1:{s:5:\"ERROR\";a:2:{i:46;i:839926;i:47;i:851316;}}i:1767646579;a:1:{s:5:\"ERROR\";a:1:{i:48;i:862706;}}i:1767648765;a:1:{s:5:\"ERROR\";a:1:{i:49;i:874096;}}i:1767648766;a:1:{s:5:\"ERROR\";a:1:{i:50;i:884318;}}i:1767648767;a:1:{s:5:\"ERROR\";a:2:{i:51;i:894540;i:52;i:904762;}}i:1767659384;a:1:{s:5:\"ERROR\";a:1:{i:53;i:914984;}}i:1767659495;a:1:{s:5:\"ERROR\";a:1:{i:54;i:925920;}}i:1767692081;a:1:{s:4:\"INFO\";a:1:{i:55;i:937397;}}i:1767696649;a:1:{s:5:\"ERROR\";a:1:{i:56;i:937490;}}i:1767735926;a:1:{s:5:\"ERROR\";a:1:{i:57;i:962319;}}i:1767735927;a:1:{s:5:\"ERROR\";a:2:{i:58;i:962701;i:59;i:963083;}}i:1767735983;a:1:{s:5:\"ERROR\";a:1:{i:60;i:963465;}}i:1767735984;a:1:{s:5:\"ERROR\";a:1:{i:61;i:963847;}}i:1767735985;a:1:{s:5:\"ERROR\";a:1:{i:62;i:964229;}}i:1768336768;a:1:{s:4:\"INFO\";a:1:{i:63;i:964611;}}i:1768340793;a:1:{s:4:\"INFO\";a:1:{i:64;i:964704;}}i:1768342589;a:1:{s:5:\"ERROR\";a:2:{i:65;i:964797;i:66;i:986618;}}i:1768342590;a:1:{s:5:\"ERROR\";a:2:{i:67;i:1008448;i:68;i:1030278;}}i:1768343458;a:1:{s:5:\"ERROR\";a:2:{i:69;i:1052099;i:70;i:1073929;}}i:1768343459;a:1:{s:5:\"ERROR\";a:1:{i:71;i:1095750;}}i:1768343460;a:1:{s:5:\"ERROR\";a:1:{i:72;i:1117580;}}i:1768343703;a:1:{s:5:\"ERROR\";a:1:{i:73;i:1139401;}}i:1768343704;a:1:{s:5:\"ERROR\";a:1:{i:74;i:1163662;}}i:1768380048;a:1:{s:4:\"INFO\";a:1:{i:75;i:1187923;}}i:1768380074;a:1:{s:4:\"INFO\";a:1:{i:76;i:1188016;}}i:1768384040;a:1:{s:4:\"INFO\";a:1:{i:77;i:1188109;}}i:1768384211;a:1:{s:4:\"INFO\";a:1:{i:78;i:1188202;}}i:1768402754;a:1:{s:5:\"ERROR\";a:1:{i:79;i:1188295;}}i:1768403169;a:1:{s:5:\"ERROR\";a:5:{i:80;i:1199385;i:81;i:1226780;i:82;i:1254175;i:83;i:1281570;i:84;i:1308965;}}i:1768403176;a:1:{s:5:\"ERROR\";a:1:{i:85;i:1336360;}}i:1768403177;a:1:{s:5:\"ERROR\";a:1:{i:86;i:1363051;}}i:1768403178;a:1:{s:5:\"ERROR\";a:2:{i:87;i:1389742;i:88;i:1416539;}}i:1768403179;a:1:{s:5:\"ERROR\";a:3:{i:89;i:1443336;i:90;i:1470133;i:91;i:1496930;}}i:1768403180;a:1:{s:5:\"ERROR\";a:1:{i:92;i:1523727;}}i:1768403185;a:1:{s:4:\"INFO\";a:1:{i:93;i:1550524;}}i:1768430376;a:1:{s:5:\"ERROR\";a:1:{i:94;i:1550618;}}}', 1769035189),
('jobapp-cache-lv:v3.21.1:file:c7ecf346-laravel.log:ecf8427e:metadata', 'a:9:{s:5:\"query\";N;s:10:\"identifier\";s:8:\"ecf8427e\";s:26:\"last_scanned_file_position\";i:1561707;s:18:\"last_scanned_index\";i:95;s:24:\"next_log_index_to_create\";i:95;s:14:\"max_chunk_size\";i:50000;s:19:\"current_chunk_index\";i:0;s:17:\"chunk_definitions\";a:0:{}s:24:\"current_chunk_definition\";a:5:{s:5:\"index\";i:0;s:4:\"size\";i:95;s:18:\"earliest_timestamp\";i:1767305235;s:16:\"latest_timestamp\";i:1768430376;s:12:\"level_counts\";a:2:{s:5:\"ERROR\";i:84;s:4:\"INFO\";i:11;}}}', 1769035189),
('jobapp-cache-lv:v3.21.1:file:c7ecf346-laravel.log:metadata', 'a:8:{s:4:\"type\";s:7:\"laravel\";s:4:\"name\";s:11:\"laravel.log\";s:4:\"path\";s:63:\"/home1/codekal2/jobsapi.codekali.co.ke/storage/logs/laravel.log\";s:4:\"size\";i:1561707;s:18:\"earliest_timestamp\";i:1767305235;s:16:\"latest_timestamp\";i:1768430376;s:26:\"last_scanned_file_position\";i:1561707;s:15:\"related_indices\";a:1:{s:8:\"ecf8427e\";a:2:{s:5:\"query\";N;s:26:\"last_scanned_file_position\";i:1561707;}}}', 1769035189),
('jobapp-cache-site_settings', 'O:18:\"App\\Models\\Setting\":33:{s:13:\"\0*\0connection\";s:5:\"mysql\";s:8:\"\0*\0table\";s:8:\"settings\";s:13:\"\0*\0primaryKey\";s:2:\"id\";s:10:\"\0*\0keyType\";s:3:\"int\";s:12:\"incrementing\";b:1;s:7:\"\0*\0with\";a:0:{}s:12:\"\0*\0withCount\";a:0:{}s:19:\"preventsLazyLoading\";b:0;s:10:\"\0*\0perPage\";i:15;s:6:\"exists\";b:1;s:18:\"wasRecentlyCreated\";b:0;s:28:\"\0*\0escapeWhenCastingToString\";b:0;s:13:\"\0*\0attributes\";a:11:{s:2:\"id\";s:1:\"1\";s:9:\"site_name\";s:6:\"JobApp\";s:12:\"site_tagline\";s:10:\"Full stack\";s:9:\"site_logo\";s:44:\"gOb8BpU92gNpjSQqn2XCsIF33eVn6q0RQPJzvxCU.png\";s:12:\"site_favicon\";s:44:\"B3whRh3rHQEYjFwfgP01zgmN2Q08IDCWhLYowC7p.png\";s:16:\"site_description\";s:174:\"The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.\";s:11:\"admin_email\";s:16:\"info@siteapp.com\";s:12:\"social_links\";s:175:\"{\"facebook\":\"https:\\/\\/facebook.com\\/siteapp\",\"twitter\":\"https:\\/\\/x.com\\/siteapp\",\"instagram\":\"https:\\/\\/instagram.com\\/siteapp\",\"linkedin\":\"https:\\/\\/linkedin.com\\/siteapp\"}\";s:13:\"custom_fields\";N;s:10:\"created_at\";s:19:\"2026-01-05 15:28:14\";s:10:\"updated_at\";s:19:\"2026-01-17 13:14:17\";}s:11:\"\0*\0original\";a:11:{s:2:\"id\";s:1:\"1\";s:9:\"site_name\";s:6:\"JobApp\";s:12:\"site_tagline\";s:10:\"Full stack\";s:9:\"site_logo\";s:44:\"gOb8BpU92gNpjSQqn2XCsIF33eVn6q0RQPJzvxCU.png\";s:12:\"site_favicon\";s:44:\"B3whRh3rHQEYjFwfgP01zgmN2Q08IDCWhLYowC7p.png\";s:16:\"site_description\";s:174:\"The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.\";s:11:\"admin_email\";s:16:\"info@siteapp.com\";s:12:\"social_links\";s:175:\"{\"facebook\":\"https:\\/\\/facebook.com\\/siteapp\",\"twitter\":\"https:\\/\\/x.com\\/siteapp\",\"instagram\":\"https:\\/\\/instagram.com\\/siteapp\",\"linkedin\":\"https:\\/\\/linkedin.com\\/siteapp\"}\";s:13:\"custom_fields\";N;s:10:\"created_at\";s:19:\"2026-01-05 15:28:14\";s:10:\"updated_at\";s:19:\"2026-01-17 13:14:17\";}s:10:\"\0*\0changes\";a:0:{}s:11:\"\0*\0previous\";a:0:{}s:8:\"\0*\0casts\";a:2:{s:12:\"social_links\";s:5:\"array\";s:13:\"custom_fields\";s:5:\"array\";}s:17:\"\0*\0classCastCache\";a:0:{}s:21:\"\0*\0attributeCastCache\";a:0:{}s:13:\"\0*\0dateFormat\";N;s:10:\"\0*\0appends\";a:0:{}s:19:\"\0*\0dispatchesEvents\";a:0:{}s:14:\"\0*\0observables\";a:0:{}s:12:\"\0*\0relations\";a:0:{}s:10:\"\0*\0touches\";a:0:{}s:27:\"\0*\0relationAutoloadCallback\";N;s:26:\"\0*\0relationAutoloadContext\";N;s:10:\"timestamps\";b:1;s:13:\"usesUniqueIds\";b:0;s:9:\"\0*\0hidden\";a:0:{}s:10:\"\0*\0visible\";a:0:{}s:11:\"\0*\0fillable\";a:8:{i:0;s:9:\"site_name\";i:1;s:12:\"site_tagline\";i:2;s:9:\"site_logo\";i:3;s:12:\"site_favicon\";i:4;s:16:\"site_description\";i:5;s:11:\"admin_email\";i:6;s:12:\"social_links\";i:7;s:13:\"custom_fields\";}s:10:\"\0*\0guarded\";a:1:{i:0;s:1:\"*\";}}', 1768760899),
('jobapp-cache-spatie.permission.cache', 'a:3:{s:5:\"alias\";a:5:{s:1:\"a\";s:2:\"id\";s:1:\"b\";s:4:\"name\";s:1:\"c\";s:19:\"permission_group_id\";s:1:\"d\";s:10:\"guard_name\";s:1:\"r\";s:5:\"roles\";}s:11:\"permissions\";a:78:{i:0;a:5:{s:1:\"a\";s:1:\"1\";s:1:\"b\";s:14:\"view_dashboard\";s:1:\"c\";s:1:\"6\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:1;a:5:{s:1:\"a\";s:1:\"2\";s:1:\"b\";s:12:\"edit_profile\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:2;a:5:{s:1:\"a\";s:1:\"3\";s:1:\"b\";s:10:\"view_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:3;a:5:{s:1:\"a\";s:1:\"4\";s:1:\"b\";s:14:\"view_analytics\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:4;a:5:{s:1:\"a\";s:1:\"5\";s:1:\"b\";s:10:\"view_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:5;a:5:{s:1:\"a\";s:1:\"6\";s:1:\"b\";s:16:\"view_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:6;a:5:{s:1:\"a\";s:1:\"7\";s:1:\"b\";s:13:\"view_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:7;a:5:{s:1:\"a\";s:1:\"9\";s:1:\"b\";s:21:\"view_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:8;a:5:{s:1:\"a\";s:2:\"10\";s:1:\"b\";s:21:\"view_user_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:9;a:5:{s:1:\"a\";s:2:\"11\";s:1:\"b\";s:10:\"view_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:10;a:5:{s:1:\"a\";s:2:\"12\";s:1:\"b\";s:22:\"view_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:11;a:5:{s:1:\"a\";s:2:\"13\";s:1:\"b\";s:15:\"create_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:12;a:5:{s:1:\"a\";s:2:\"14\";s:1:\"b\";s:13:\"edit_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:13;a:5:{s:1:\"a\";s:2:\"15\";s:1:\"b\";s:15:\"delete_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:14;a:5:{s:1:\"a\";s:2:\"16\";s:1:\"b\";s:24:\"create_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:15;a:5:{s:1:\"a\";s:2:\"17\";s:1:\"b\";s:22:\"edit_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:16;a:5:{s:1:\"a\";s:2:\"18\";s:1:\"b\";s:24:\"delete_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:17;a:5:{s:1:\"a\";s:2:\"19\";s:1:\"b\";s:16:\"edit_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:18;a:5:{s:1:\"a\";s:2:\"20\";s:1:\"b\";s:18:\"delete_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:19;a:5:{s:1:\"a\";s:2:\"21\";s:1:\"b\";s:12:\"create_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:20;a:5:{s:1:\"a\";s:2:\"22\";s:1:\"b\";s:10:\"edit_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:21;a:5:{s:1:\"a\";s:2:\"23\";s:1:\"b\";s:12:\"delete_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:22;a:5:{s:1:\"a\";s:2:\"24\";s:1:\"b\";s:12:\"create_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:23;a:5:{s:1:\"a\";s:2:\"25\";s:1:\"b\";s:18:\"view_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:24;a:5:{s:1:\"a\";s:2:\"26\";s:1:\"b\";s:20:\"create_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:25;a:5:{s:1:\"a\";s:2:\"27\";s:1:\"b\";s:18:\"edit_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:26;a:5:{s:1:\"a\";s:2:\"28\";s:1:\"b\";s:20:\"delete_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:27;a:5:{s:1:\"a\";s:2:\"29\";s:1:\"b\";s:18:\"view_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:28;a:5:{s:1:\"a\";s:2:\"30\";s:1:\"b\";s:18:\"edit_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:29;a:5:{s:1:\"a\";s:2:\"31\";s:1:\"b\";s:20:\"create_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:30;a:5:{s:1:\"a\";s:2:\"32\";s:1:\"b\";s:20:\"delete_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:31;a:5:{s:1:\"a\";s:2:\"33\";s:1:\"b\";s:23:\"create_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:32;a:5:{s:1:\"a\";s:2:\"34\";s:1:\"b\";s:21:\"edit_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:33;a:5:{s:1:\"a\";s:2:\"35\";s:1:\"b\";s:23:\"delete_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:34;a:5:{s:1:\"a\";s:2:\"36\";s:1:\"b\";s:12:\"create_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:35;a:5:{s:1:\"a\";s:2:\"37\";s:1:\"b\";s:10:\"edit_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:36;a:5:{s:1:\"a\";s:2:\"38\";s:1:\"b\";s:12:\"delete_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:37;a:5:{s:1:\"a\";s:2:\"39\";s:1:\"b\";s:10:\"edit_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:38;a:5:{s:1:\"a\";s:2:\"40\";s:1:\"b\";s:12:\"delete_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:39;a:5:{s:1:\"a\";s:2:\"41\";s:1:\"b\";s:17:\"create_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:40;a:5:{s:1:\"a\";s:2:\"42\";s:1:\"b\";s:15:\"edit_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:41;a:5:{s:1:\"a\";s:2:\"43\";s:1:\"b\";s:15:\"view_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:42;a:5:{s:1:\"a\";s:2:\"44\";s:1:\"b\";s:17:\"delete_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:43;a:5:{s:1:\"a\";s:2:\"45\";s:1:\"b\";s:22:\"create_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:44;a:5:{s:1:\"a\";s:2:\"46\";s:1:\"b\";s:20:\"edit_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:45;a:5:{s:1:\"a\";s:2:\"47\";s:1:\"b\";s:20:\"view_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:46;a:5:{s:1:\"a\";s:2:\"48\";s:1:\"b\";s:22:\"delete_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:47;a:5:{s:1:\"a\";s:2:\"49\";s:1:\"b\";s:16:\"create_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:48;a:5:{s:1:\"a\";s:2:\"50\";s:1:\"b\";s:14:\"edit_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:49;a:5:{s:1:\"a\";s:2:\"51\";s:1:\"b\";s:14:\"view_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:50;a:5:{s:1:\"a\";s:2:\"52\";s:1:\"b\";s:16:\"delete_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:51;a:5:{s:1:\"a\";s:2:\"53\";s:1:\"b\";s:20:\"create_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:52;a:5:{s:1:\"a\";s:2:\"54\";s:1:\"b\";s:18:\"edit_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:53;a:5:{s:1:\"a\";s:2:\"55\";s:1:\"b\";s:18:\"view_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:54;a:5:{s:1:\"a\";s:2:\"56\";s:1:\"b\";s:20:\"delete_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:55;a:5:{s:1:\"a\";s:2:\"57\";s:1:\"b\";s:12:\"create_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:56;a:5:{s:1:\"a\";s:2:\"58\";s:1:\"b\";s:10:\"edit_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:57;a:5:{s:1:\"a\";s:2:\"59\";s:1:\"b\";s:10:\"view_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:58;a:5:{s:1:\"a\";s:2:\"60\";s:1:\"b\";s:12:\"delete_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:59;a:5:{s:1:\"a\";s:2:\"61\";s:1:\"b\";s:12:\"create_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:60;a:5:{s:1:\"a\";s:2:\"62\";s:1:\"b\";s:10:\"view_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:61;a:5:{s:1:\"a\";s:2:\"63\";s:1:\"b\";s:12:\"delete_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:62;a:5:{s:1:\"a\";s:2:\"64\";s:1:\"b\";s:15:\"create_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:63;a:5:{s:1:\"a\";s:2:\"65\";s:1:\"b\";s:13:\"edit_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:64;a:5:{s:1:\"a\";s:2:\"66\";s:1:\"b\";s:13:\"view_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:65;a:5:{s:1:\"a\";s:2:\"67\";s:1:\"b\";s:15:\"delete_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:66;a:5:{s:1:\"a\";s:2:\"68\";s:1:\"b\";s:11:\"create_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:67;a:5:{s:1:\"a\";s:2:\"69\";s:1:\"b\";s:9:\"edit_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:5:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;}}i:68;a:5:{s:1:\"a\";s:2:\"70\";s:1:\"b\";s:9:\"view_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:69;a:5:{s:1:\"a\";s:2:\"71\";s:1:\"b\";s:11:\"delete_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:70;a:5:{s:1:\"a\";s:2:\"72\";s:1:\"b\";s:11:\"create_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:9;}}i:71;a:5:{s:1:\"a\";s:2:\"73\";s:1:\"b\";s:9:\"edit_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:9;}}i:72;a:5:{s:1:\"a\";s:2:\"74\";s:1:\"b\";s:9:\"view_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:9;}}i:73;a:5:{s:1:\"a\";s:2:\"75\";s:1:\"b\";s:11:\"delete_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:74;a:5:{s:1:\"a\";s:2:\"76\";s:1:\"b\";s:17:\"create_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:75;a:5:{s:1:\"a\";s:2:\"77\";s:1:\"b\";s:15:\"edit_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:76;a:5:{s:1:\"a\";s:2:\"78\";s:1:\"b\";s:15:\"view_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:77;a:5:{s:1:\"a\";s:2:\"79\";s:1:\"b\";s:17:\"delete_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}}s:5:\"roles\";a:6:{i:0;a:3:{s:1:\"a\";s:1:\"1\";s:1:\"b\";s:5:\"admin\";s:1:\"d\";s:7:\"sanctum\";}i:1;a:3:{s:1:\"a\";s:1:\"2\";s:1:\"b\";s:7:\"manager\";s:1:\"d\";s:7:\"sanctum\";}i:2;a:3:{s:1:\"a\";s:1:\"4\";s:1:\"b\";s:8:\"employee\";s:1:\"d\";s:7:\"sanctum\";}i:3;a:3:{s:1:\"a\";s:1:\"7\";s:1:\"b\";s:10:\"superadmin\";s:1:\"d\";s:7:\"sanctum\";}i:4;a:3:{s:1:\"a\";s:1:\"9\";s:1:\"b\";s:8:\"employer\";s:1:\"d\";s:7:\"sanctum\";}i:5;a:3:{s:1:\"a\";s:2:\"10\";s:1:\"b\";s:8:\"customer\";s:1:\"d\";s:7:\"sanctum\";}}}', 1768820623),
('jobsapp-cache-lv:v3.21.1:file:406ebc03-laravel.log:ecf8427e:chunk:0', 'a:96:{i:1767316035;a:1:{s:5:\"ERROR\";a:1:{i:0;i:0;}}i:1767316053;a:1:{s:5:\"ERROR\";a:1:{i:1;i:36562;}}i:1767316174;a:1:{s:5:\"ERROR\";a:1:{i:2;i:53319;}}i:1767316394;a:1:{s:5:\"ERROR\";a:1:{i:3;i:89881;}}i:1767361137;a:1:{s:5:\"ERROR\";a:1:{i:4;i:106638;}}i:1767362691;a:1:{s:5:\"ERROR\";a:1:{i:5;i:106953;}}i:1767362886;a:1:{s:5:\"ERROR\";a:1:{i:6;i:118874;}}i:1767362939;a:1:{s:5:\"ERROR\";a:1:{i:7;i:130023;}}i:1767366731;a:1:{s:5:\"ERROR\";a:1:{i:8;i:141172;}}i:1767366732;a:1:{s:5:\"ERROR\";a:2:{i:9;i:154557;i:10;i:167942;}}i:1767366733;a:1:{s:5:\"ERROR\";a:1:{i:11;i:181327;}}i:1767366735;a:1:{s:5:\"ERROR\";a:1:{i:12;i:194712;}}i:1767366736;a:1:{s:5:\"ERROR\";a:1:{i:13;i:208097;}}i:1767478118;a:1:{s:5:\"ERROR\";a:1:{i:14;i:221482;}}i:1767478651;a:1:{s:5:\"ERROR\";a:1:{i:15;i:238239;}}i:1767478787;a:1:{s:5:\"ERROR\";a:1:{i:16;i:254201;}}i:1767478824;a:1:{s:5:\"ERROR\";a:1:{i:17;i:270163;}}i:1768256377;a:1:{s:5:\"ERROR\";a:1:{i:18;i:275102;}}i:1768257163;a:1:{s:5:\"ERROR\";a:1:{i:19;i:291694;}}i:1768257174;a:1:{s:5:\"ERROR\";a:1:{i:20;i:308286;}}i:1768257235;a:1:{s:5:\"ERROR\";a:1:{i:21;i:324878;}}i:1768257259;a:1:{s:5:\"ERROR\";a:1:{i:22;i:341426;}}i:1768257606;a:1:{s:5:\"ERROR\";a:1:{i:23;i:358113;}}i:1768258038;a:1:{s:5:\"ERROR\";a:1:{i:24;i:374784;}}i:1768258338;a:1:{s:5:\"ERROR\";a:1:{i:25;i:391312;}}i:1768258359;a:1:{s:5:\"ERROR\";a:1:{i:26;i:407983;}}i:1768258634;a:1:{s:5:\"ERROR\";a:1:{i:27;i:424126;}}i:1768268089;a:1:{s:4:\"INFO\";a:1:{i:28;i:440789;}}i:1768269703;a:1:{s:4:\"INFO\";a:1:{i:29;i:440877;}}i:1768269739;a:1:{s:5:\"ERROR\";a:1:{i:30;i:440965;}}i:1768269740;a:1:{s:5:\"ERROR\";a:1:{i:31;i:467348;}}i:1768269782;a:1:{s:5:\"ERROR\";a:1:{i:32;i:493731;}}i:1768269783;a:1:{s:5:\"ERROR\";a:1:{i:33;i:520114;}}i:1768270175;a:1:{s:5:\"ERROR\";a:1:{i:34;i:546497;}}i:1768270177;a:1:{s:5:\"ERROR\";a:1:{i:35;i:546915;}}i:1768270228;a:1:{s:5:\"ERROR\";a:1:{i:36;i:547333;}}i:1768270229;a:1:{s:5:\"ERROR\";a:1:{i:37;i:547751;}}i:1768270230;a:1:{s:5:\"ERROR\";a:1:{i:38;i:548169;}}i:1768270231;a:1:{s:5:\"ERROR\";a:1:{i:39;i:548587;}}i:1768270232;a:1:{s:5:\"ERROR\";a:2:{i:40;i:549005;i:41;i:549423;}}i:1768270233;a:1:{s:5:\"ERROR\";a:1:{i:42;i:549841;}}i:1768270234;a:1:{s:5:\"ERROR\";a:1:{i:43;i:550259;}}i:1768270235;a:1:{s:5:\"ERROR\";a:2:{i:44;i:550677;i:45;i:551095;}}i:1768270236;a:1:{s:5:\"ERROR\";a:1:{i:46;i:551513;}}i:1768271649;a:1:{s:4:\"INFO\";a:1:{i:47;i:551931;}}i:1768273882;a:1:{s:5:\"ERROR\";a:1:{i:48;i:552019;}}i:1768274384;a:1:{s:5:\"ERROR\";a:1:{i:49;i:584041;}}i:1768274385;a:1:{s:5:\"ERROR\";a:1:{i:50;i:610131;}}i:1768274386;a:1:{s:5:\"ERROR\";a:2:{i:51;i:614341;i:52;i:640431;}}i:1768274790;a:1:{s:5:\"ERROR\";a:2:{i:53;i:644641;i:54;i:670668;}}i:1768274791;a:1:{s:5:\"ERROR\";a:2:{i:55;i:674815;i:56;i:700842;}}i:1768274949;a:1:{s:4:\"INFO\";a:1:{i:57;i:704989;}}i:1768275385;a:1:{s:5:\"ERROR\";a:1:{i:58;i:705077;}}i:1768275386;a:1:{s:5:\"ERROR\";a:1:{i:59;i:733485;}}i:1768275734;a:1:{s:5:\"ERROR\";a:1:{i:60;i:761893;}}i:1768275735;a:1:{s:5:\"ERROR\";a:1:{i:61;i:769306;}}i:1768275754;a:1:{s:5:\"ERROR\";a:1:{i:62;i:776719;}}i:1768275756;a:1:{s:5:\"ERROR\";a:1:{i:63;i:784132;}}i:1768275757;a:1:{s:5:\"ERROR\";a:1:{i:64;i:791545;}}i:1768275758;a:1:{s:5:\"ERROR\";a:1:{i:65;i:798958;}}i:1768275759;a:1:{s:5:\"ERROR\";a:1:{i:66;i:806371;}}i:1768275760;a:1:{s:5:\"ERROR\";a:1:{i:67;i:813784;}}i:1768275761;a:1:{s:5:\"ERROR\";a:1:{i:68;i:821197;}}i:1768275802;a:1:{s:5:\"ERROR\";a:2:{i:69;i:828610;i:70;i:836023;}}i:1768275804;a:1:{s:5:\"ERROR\";a:1:{i:71;i:843436;}}i:1768275806;a:1:{s:5:\"ERROR\";a:1:{i:72;i:850849;}}i:1768275807;a:1:{s:5:\"ERROR\";a:1:{i:73;i:858262;}}i:1768275808;a:1:{s:5:\"ERROR\";a:1:{i:74;i:865675;}}i:1768275809;a:1:{s:5:\"ERROR\";a:1:{i:75;i:873088;}}i:1768275824;a:1:{s:5:\"ERROR\";a:1:{i:76;i:880501;}}i:1768275842;a:1:{s:5:\"ERROR\";a:2:{i:77;i:887914;i:78;i:895327;}}i:1768275843;a:1:{s:5:\"ERROR\";a:1:{i:79;i:902740;}}i:1768275844;a:1:{s:5:\"ERROR\";a:1:{i:80;i:910153;}}i:1768275845;a:1:{s:5:\"ERROR\";a:1:{i:81;i:917566;}}i:1768275847;a:1:{s:5:\"ERROR\";a:1:{i:82;i:924979;}}i:1768275848;a:1:{s:5:\"ERROR\";a:1:{i:83;i:932392;}}i:1768275890;a:1:{s:4:\"INFO\";a:1:{i:84;i:939805;}}i:1768276016;a:1:{s:5:\"ERROR\";a:1:{i:85;i:939893;}}i:1768276017;a:1:{s:5:\"ERROR\";a:1:{i:86;i:953399;}}i:1768276214;a:1:{s:5:\"ERROR\";a:1:{i:87;i:966905;}}i:1768276215;a:1:{s:5:\"ERROR\";a:1:{i:88;i:998515;}}i:1768284357;a:1:{s:5:\"ERROR\";a:1:{i:89;i:1030125;}}i:1768307196;a:1:{s:5:\"ERROR\";a:1:{i:90;i:1044353;}}i:1768316642;a:1:{s:5:\"ERROR\";a:1:{i:91;i:1044667;}}i:1768316706;a:1:{s:5:\"ERROR\";a:1:{i:92;i:1058895;}}i:1768316782;a:1:{s:5:\"ERROR\";a:1:{i:93;i:1073123;}}i:1768318750;a:1:{s:5:\"ERROR\";a:1:{i:94;i:1087380;}}i:1768318941;a:1:{s:5:\"ERROR\";a:1:{i:95;i:1101639;}}i:1768318987;a:1:{s:5:\"ERROR\";a:1:{i:96;i:1115898;}}i:1768319615;a:1:{s:5:\"ERROR\";a:1:{i:97;i:1149449;}}i:1768319739;a:1:{s:5:\"ERROR\";a:1:{i:98;i:1183000;}}i:1768319850;a:1:{s:5:\"ERROR\";a:1:{i:99;i:1199109;}}i:1768320299;a:1:{s:5:\"ERROR\";a:1:{i:100;i:1215218;}}i:1768320415;a:1:{s:5:\"ERROR\";a:1:{i:101;i:1228806;}}i:1768320457;a:1:{s:5:\"ERROR\";a:1:{i:102;i:1244975;}}i:1768320636;a:1:{s:5:\"ERROR\";a:1:{i:103;i:1282301;}}}', 1768925442),
('jobsapp-cache-lv:v3.21.1:file:406ebc03-laravel.log:ecf8427e:metadata', 'a:9:{s:5:\"query\";N;s:10:\"identifier\";s:8:\"ecf8427e\";s:26:\"last_scanned_file_position\";i:1319627;s:18:\"last_scanned_index\";i:104;s:24:\"next_log_index_to_create\";i:104;s:14:\"max_chunk_size\";i:50000;s:19:\"current_chunk_index\";i:0;s:17:\"chunk_definitions\";a:0:{}s:24:\"current_chunk_definition\";a:5:{s:5:\"index\";i:0;s:4:\"size\";i:104;s:18:\"earliest_timestamp\";i:1767316035;s:16:\"latest_timestamp\";i:1768320636;s:12:\"level_counts\";a:2:{s:5:\"ERROR\";i:99;s:4:\"INFO\";i:5;}}}', 1768925442),
('jobsapp-cache-lv:v3.21.1:file:406ebc03-laravel.log:metadata', 'a:8:{s:4:\"type\";s:7:\"laravel\";s:4:\"name\";s:11:\"laravel.log\";s:4:\"path\";s:51:\"C:\\xampp\\htdocs\\JobApp\\API\\storage\\logs\\laravel.log\";s:4:\"size\";i:1319627;s:18:\"earliest_timestamp\";i:1767316035;s:16:\"latest_timestamp\";i:1768320636;s:26:\"last_scanned_file_position\";i:1319627;s:15:\"related_indices\";a:1:{s:8:\"ecf8427e\";a:2:{s:5:\"query\";N;s:26:\"last_scanned_file_position\";i:1319627;}}}', 1768925442),
('jobsapp-cache-site_settings', 'O:18:\"App\\Models\\Setting\":33:{s:13:\"\0*\0connection\";s:5:\"mysql\";s:8:\"\0*\0table\";s:8:\"settings\";s:13:\"\0*\0primaryKey\";s:2:\"id\";s:10:\"\0*\0keyType\";s:3:\"int\";s:12:\"incrementing\";b:1;s:7:\"\0*\0with\";a:0:{}s:12:\"\0*\0withCount\";a:0:{}s:19:\"preventsLazyLoading\";b:0;s:10:\"\0*\0perPage\";i:15;s:6:\"exists\";b:1;s:18:\"wasRecentlyCreated\";b:0;s:28:\"\0*\0escapeWhenCastingToString\";b:0;s:13:\"\0*\0attributes\";a:11:{s:2:\"id\";i:1;s:9:\"site_name\";s:7:\"SiteApp\";s:12:\"site_tagline\";s:10:\"Full stack\";s:9:\"site_logo\";s:44:\"gOb8BpU92gNpjSQqn2XCsIF33eVn6q0RQPJzvxCU.png\";s:12:\"site_favicon\";s:44:\"B3whRh3rHQEYjFwfgP01zgmN2Q08IDCWhLYowC7p.png\";s:16:\"site_description\";s:174:\"The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.\";s:11:\"admin_email\";s:16:\"info@siteapp.com\";s:12:\"social_links\";s:175:\"{\"facebook\":\"https:\\/\\/facebook.com\\/siteapp\",\"twitter\":\"https:\\/\\/x.com\\/siteapp\",\"instagram\":\"https:\\/\\/instagram.com\\/siteapp\",\"linkedin\":\"https:\\/\\/linkedin.com\\/siteapp\"}\";s:13:\"custom_fields\";N;s:10:\"created_at\";s:19:\"2026-01-05 15:28:14\";s:10:\"updated_at\";s:19:\"2026-01-13 01:53:55\";}s:11:\"\0*\0original\";a:11:{s:2:\"id\";i:1;s:9:\"site_name\";s:7:\"SiteApp\";s:12:\"site_tagline\";s:10:\"Full stack\";s:9:\"site_logo\";s:44:\"gOb8BpU92gNpjSQqn2XCsIF33eVn6q0RQPJzvxCU.png\";s:12:\"site_favicon\";s:44:\"B3whRh3rHQEYjFwfgP01zgmN2Q08IDCWhLYowC7p.png\";s:16:\"site_description\";s:174:\"The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.\";s:11:\"admin_email\";s:16:\"info@siteapp.com\";s:12:\"social_links\";s:175:\"{\"facebook\":\"https:\\/\\/facebook.com\\/siteapp\",\"twitter\":\"https:\\/\\/x.com\\/siteapp\",\"instagram\":\"https:\\/\\/instagram.com\\/siteapp\",\"linkedin\":\"https:\\/\\/linkedin.com\\/siteapp\"}\";s:13:\"custom_fields\";N;s:10:\"created_at\";s:19:\"2026-01-05 15:28:14\";s:10:\"updated_at\";s:19:\"2026-01-13 01:53:55\";}s:10:\"\0*\0changes\";a:0:{}s:11:\"\0*\0previous\";a:0:{}s:8:\"\0*\0casts\";a:2:{s:12:\"social_links\";s:5:\"array\";s:13:\"custom_fields\";s:5:\"array\";}s:17:\"\0*\0classCastCache\";a:0:{}s:21:\"\0*\0attributeCastCache\";a:0:{}s:13:\"\0*\0dateFormat\";N;s:10:\"\0*\0appends\";a:0:{}s:19:\"\0*\0dispatchesEvents\";a:0:{}s:14:\"\0*\0observables\";a:0:{}s:12:\"\0*\0relations\";a:0:{}s:10:\"\0*\0touches\";a:0:{}s:27:\"\0*\0relationAutoloadCallback\";N;s:26:\"\0*\0relationAutoloadContext\";N;s:10:\"timestamps\";b:1;s:13:\"usesUniqueIds\";b:0;s:9:\"\0*\0hidden\";a:0:{}s:10:\"\0*\0visible\";a:0:{}s:11:\"\0*\0fillable\";a:8:{i:0;s:9:\"site_name\";i:1;s:12:\"site_tagline\";i:2;s:9:\"site_logo\";i:3;s:12:\"site_favicon\";i:4;s:16:\"site_description\";i:5;s:11:\"admin_email\";i:6;s:12:\"social_links\";i:7;s:13:\"custom_fields\";}s:10:\"\0*\0guarded\";a:1:{i:0;s:1:\"*\";}}', 1768326355);
INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
('jobsapp-cache-spatie.permission.cache', 'a:3:{s:5:\"alias\";a:5:{s:1:\"a\";s:2:\"id\";s:1:\"b\";s:4:\"name\";s:1:\"c\";s:19:\"permission_group_id\";s:1:\"d\";s:10:\"guard_name\";s:1:\"r\";s:5:\"roles\";}s:11:\"permissions\";a:78:{i:0;a:5:{s:1:\"a\";i:1;s:1:\"b\";s:14:\"view_dashboard\";s:1:\"c\";s:1:\"6\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:1;a:5:{s:1:\"a\";i:2;s:1:\"b\";s:12:\"edit_profile\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:2;a:5:{s:1:\"a\";i:3;s:1:\"b\";s:10:\"view_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:3;a:5:{s:1:\"a\";i:4;s:1:\"b\";s:14:\"view_analytics\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:6:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;i:4;i:9;i:5;i:10;}}i:4;a:5:{s:1:\"a\";i:5;s:1:\"b\";s:10:\"view_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:5;a:5:{s:1:\"a\";i:6;s:1:\"b\";s:16:\"view_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:6;a:5:{s:1:\"a\";i:7;s:1:\"b\";s:13:\"view_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:7;a:5:{s:1:\"a\";i:9;s:1:\"b\";s:21:\"view_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:8;a:5:{s:1:\"a\";i:10;s:1:\"b\";s:21:\"view_user_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:9;a:5:{s:1:\"a\";i:11;s:1:\"b\";s:10:\"view_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:10;a:5:{s:1:\"a\";i:12;s:1:\"b\";s:22:\"view_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:11;a:5:{s:1:\"a\";i:13;s:1:\"b\";s:15:\"create_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:12;a:5:{s:1:\"a\";i:14;s:1:\"b\";s:13:\"edit_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:13;a:5:{s:1:\"a\";i:15;s:1:\"b\";s:15:\"delete_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:14;a:5:{s:1:\"a\";i:16;s:1:\"b\";s:24:\"create_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:15;a:5:{s:1:\"a\";i:17;s:1:\"b\";s:22:\"edit_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:16;a:5:{s:1:\"a\";i:18;s:1:\"b\";s:24:\"delete_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:17;a:5:{s:1:\"a\";i:19;s:1:\"b\";s:16:\"edit_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:18;a:5:{s:1:\"a\";i:20;s:1:\"b\";s:18:\"delete_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:19;a:5:{s:1:\"a\";i:21;s:1:\"b\";s:12:\"create_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:20;a:5:{s:1:\"a\";i:22;s:1:\"b\";s:10:\"edit_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:21;a:5:{s:1:\"a\";i:23;s:1:\"b\";s:12:\"delete_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:22;a:5:{s:1:\"a\";i:24;s:1:\"b\";s:12:\"create_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:23;a:5:{s:1:\"a\";i:25;s:1:\"b\";s:18:\"view_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:24;a:5:{s:1:\"a\";i:26;s:1:\"b\";s:20:\"create_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:25;a:5:{s:1:\"a\";i:27;s:1:\"b\";s:18:\"edit_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:26;a:5:{s:1:\"a\";i:28;s:1:\"b\";s:20:\"delete_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:27;a:5:{s:1:\"a\";i:29;s:1:\"b\";s:18:\"view_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:28;a:5:{s:1:\"a\";i:30;s:1:\"b\";s:18:\"edit_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:29;a:5:{s:1:\"a\";i:31;s:1:\"b\";s:20:\"create_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:30;a:5:{s:1:\"a\";i:32;s:1:\"b\";s:20:\"delete_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:31;a:5:{s:1:\"a\";i:33;s:1:\"b\";s:23:\"create_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:32;a:5:{s:1:\"a\";i:34;s:1:\"b\";s:21:\"edit_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:33;a:5:{s:1:\"a\";i:35;s:1:\"b\";s:23:\"delete_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:34;a:5:{s:1:\"a\";i:36;s:1:\"b\";s:12:\"create_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:35;a:5:{s:1:\"a\";i:37;s:1:\"b\";s:10:\"edit_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:36;a:5:{s:1:\"a\";i:38;s:1:\"b\";s:12:\"delete_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:37;a:5:{s:1:\"a\";i:39;s:1:\"b\";s:10:\"edit_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:38;a:5:{s:1:\"a\";i:40;s:1:\"b\";s:12:\"delete_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:39;a:5:{s:1:\"a\";i:41;s:1:\"b\";s:17:\"create_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:40;a:5:{s:1:\"a\";i:42;s:1:\"b\";s:15:\"edit_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:41;a:5:{s:1:\"a\";i:43;s:1:\"b\";s:15:\"view_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:42;a:5:{s:1:\"a\";i:44;s:1:\"b\";s:17:\"delete_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:43;a:5:{s:1:\"a\";i:45;s:1:\"b\";s:22:\"create_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:44;a:5:{s:1:\"a\";i:46;s:1:\"b\";s:20:\"edit_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:45;a:5:{s:1:\"a\";i:47;s:1:\"b\";s:20:\"view_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:46;a:5:{s:1:\"a\";i:48;s:1:\"b\";s:22:\"delete_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:47;a:5:{s:1:\"a\";i:49;s:1:\"b\";s:16:\"create_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:48;a:5:{s:1:\"a\";i:50;s:1:\"b\";s:14:\"edit_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:49;a:5:{s:1:\"a\";i:51;s:1:\"b\";s:14:\"view_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:50;a:5:{s:1:\"a\";i:52;s:1:\"b\";s:16:\"delete_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:51;a:5:{s:1:\"a\";i:53;s:1:\"b\";s:20:\"create_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:52;a:5:{s:1:\"a\";i:54;s:1:\"b\";s:18:\"edit_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:53;a:5:{s:1:\"a\";i:55;s:1:\"b\";s:18:\"view_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:54;a:5:{s:1:\"a\";i:56;s:1:\"b\";s:20:\"delete_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:55;a:5:{s:1:\"a\";i:57;s:1:\"b\";s:12:\"create_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:56;a:5:{s:1:\"a\";i:58;s:1:\"b\";s:10:\"edit_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:57;a:5:{s:1:\"a\";i:59;s:1:\"b\";s:10:\"view_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:58;a:5:{s:1:\"a\";i:60;s:1:\"b\";s:12:\"delete_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:59;a:5:{s:1:\"a\";i:61;s:1:\"b\";s:12:\"create_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:60;a:5:{s:1:\"a\";i:62;s:1:\"b\";s:10:\"view_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:61;a:5:{s:1:\"a\";i:63;s:1:\"b\";s:12:\"delete_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:62;a:5:{s:1:\"a\";i:64;s:1:\"b\";s:15:\"create_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:63;a:5:{s:1:\"a\";i:65;s:1:\"b\";s:13:\"edit_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:64;a:5:{s:1:\"a\";i:66;s:1:\"b\";s:13:\"view_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:65;a:5:{s:1:\"a\";i:67;s:1:\"b\";s:15:\"delete_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:66;a:5:{s:1:\"a\";i:68;s:1:\"b\";s:11:\"create_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:10;}}i:67;a:5:{s:1:\"a\";i:69;s:1:\"b\";s:9:\"edit_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:68;a:5:{s:1:\"a\";i:70;s:1:\"b\";s:9:\"view_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:7;i:2;i:9;i:3;i:10;}}i:69;a:5:{s:1:\"a\";i:71;s:1:\"b\";s:11:\"delete_bids\";s:1:\"c\";s:2:\"22\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:70;a:5:{s:1:\"a\";i:72;s:1:\"b\";s:11:\"create_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:9;}}i:71;a:5:{s:1:\"a\";i:73;s:1:\"b\";s:9:\"edit_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:9;}}i:72;a:5:{s:1:\"a\";i:74;s:1:\"b\";s:9:\"view_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:9;}}i:73;a:5:{s:1:\"a\";i:75;s:1:\"b\";s:11:\"delete_jobs\";s:1:\"c\";s:2:\"20\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:74;a:5:{s:1:\"a\";i:76;s:1:\"b\";s:17:\"create_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:75;a:5:{s:1:\"a\";i:77;s:1:\"b\";s:15:\"edit_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:76;a:5:{s:1:\"a\";i:78;s:1:\"b\";s:15:\"view_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:7;i:2;i:9;}}i:77;a:5:{s:1:\"a\";i:79;s:1:\"b\";s:17:\"delete_categories\";s:1:\"c\";s:2:\"21\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}}s:5:\"roles\";a:6:{i:0;a:3:{s:1:\"a\";i:1;s:1:\"b\";s:5:\"admin\";s:1:\"d\";s:7:\"sanctum\";}i:1;a:3:{s:1:\"a\";i:2;s:1:\"b\";s:7:\"manager\";s:1:\"d\";s:7:\"sanctum\";}i:2;a:3:{s:1:\"a\";i:4;s:1:\"b\";s:8:\"employee\";s:1:\"d\";s:7:\"sanctum\";}i:3;a:3:{s:1:\"a\";i:7;s:1:\"b\";s:10:\"superadmin\";s:1:\"d\";s:7:\"sanctum\";}i:4;a:3:{s:1:\"a\";i:9;s:1:\"b\";s:8:\"employer\";s:1:\"d\";s:7:\"sanctum\";}i:5;a:3:{s:1:\"a\";i:10;s:1:\"b\";s:8:\"customer\";s:1:\"d\";s:7:\"sanctum\";}}}', 1768361541),
('projectmanager-cache-spatie.permission.cache', 'a:3:{s:5:\"alias\";a:5:{s:1:\"a\";s:2:\"id\";s:1:\"b\";s:4:\"name\";s:1:\"c\";s:19:\"permission_group_id\";s:1:\"d\";s:10:\"guard_name\";s:1:\"r\";s:5:\"roles\";}s:11:\"permissions\";a:51:{i:0;a:5:{s:1:\"a\";s:1:\"1\";s:1:\"b\";s:14:\"view_dashboard\";s:1:\"c\";s:1:\"6\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:1;a:5:{s:1:\"a\";s:1:\"2\";s:1:\"b\";s:12:\"edit_profile\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:2;a:5:{s:1:\"a\";s:1:\"3\";s:1:\"b\";s:10:\"view_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:3;a:5:{s:1:\"a\";s:1:\"4\";s:1:\"b\";s:14:\"view_analytics\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:4;a:5:{s:1:\"a\";s:1:\"5\";s:1:\"b\";s:10:\"view_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:5;a:5:{s:1:\"a\";s:1:\"6\";s:1:\"b\";s:16:\"view_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:6;a:5:{s:1:\"a\";s:1:\"7\";s:1:\"b\";s:13:\"view_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:7;a:5:{s:1:\"a\";s:1:\"9\";s:1:\"b\";s:21:\"view_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:8;a:5:{s:1:\"a\";s:2:\"10\";s:1:\"b\";s:21:\"view_user_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:9;a:5:{s:1:\"a\";s:2:\"11\";s:1:\"b\";s:10:\"view_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:10;a:5:{s:1:\"a\";s:2:\"12\";s:1:\"b\";s:22:\"view_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:11;a:5:{s:1:\"a\";s:2:\"13\";s:1:\"b\";s:15:\"create_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:12;a:5:{s:1:\"a\";s:2:\"14\";s:1:\"b\";s:13:\"edit_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:13;a:5:{s:1:\"a\";s:2:\"15\";s:1:\"b\";s:15:\"delete_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:14;a:5:{s:1:\"a\";s:2:\"16\";s:1:\"b\";s:24:\"create_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:15;a:5:{s:1:\"a\";s:2:\"17\";s:1:\"b\";s:22:\"edit_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:16;a:5:{s:1:\"a\";s:2:\"18\";s:1:\"b\";s:24:\"delete_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:17;a:5:{s:1:\"a\";s:2:\"19\";s:1:\"b\";s:16:\"edit_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:18;a:5:{s:1:\"a\";s:2:\"20\";s:1:\"b\";s:18:\"delete_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:19;a:5:{s:1:\"a\";s:2:\"21\";s:1:\"b\";s:12:\"create_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:20;a:5:{s:1:\"a\";s:2:\"22\";s:1:\"b\";s:10:\"edit_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:21;a:5:{s:1:\"a\";s:2:\"23\";s:1:\"b\";s:12:\"delete_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:22;a:5:{s:1:\"a\";s:2:\"24\";s:1:\"b\";s:12:\"create_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:23;a:5:{s:1:\"a\";s:2:\"25\";s:1:\"b\";s:18:\"view_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:24;a:5:{s:1:\"a\";s:2:\"26\";s:1:\"b\";s:20:\"create_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:25;a:5:{s:1:\"a\";s:2:\"27\";s:1:\"b\";s:18:\"edit_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:26;a:5:{s:1:\"a\";s:2:\"28\";s:1:\"b\";s:20:\"delete_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:27;a:5:{s:1:\"a\";s:2:\"29\";s:1:\"b\";s:18:\"view_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:28;a:5:{s:1:\"a\";s:2:\"30\";s:1:\"b\";s:18:\"edit_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:29;a:5:{s:1:\"a\";s:2:\"31\";s:1:\"b\";s:20:\"create_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:30;a:5:{s:1:\"a\";s:2:\"32\";s:1:\"b\";s:20:\"delete_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:31;a:5:{s:1:\"a\";s:2:\"33\";s:1:\"b\";s:23:\"create_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:32;a:5:{s:1:\"a\";s:2:\"34\";s:1:\"b\";s:21:\"edit_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:33;a:5:{s:1:\"a\";s:2:\"35\";s:1:\"b\";s:23:\"delete_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:34;a:5:{s:1:\"a\";s:2:\"36\";s:1:\"b\";s:12:\"create_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:35;a:5:{s:1:\"a\";s:2:\"37\";s:1:\"b\";s:10:\"edit_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:36;a:5:{s:1:\"a\";s:2:\"38\";s:1:\"b\";s:12:\"delete_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:37;a:5:{s:1:\"a\";s:2:\"39\";s:1:\"b\";s:10:\"edit_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:38;a:5:{s:1:\"a\";s:2:\"40\";s:1:\"b\";s:12:\"delete_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:39;a:5:{s:1:\"a\";s:2:\"41\";s:1:\"b\";s:17:\"create_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:40;a:5:{s:1:\"a\";s:2:\"42\";s:1:\"b\";s:15:\"edit_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:41;a:5:{s:1:\"a\";s:2:\"43\";s:1:\"b\";s:15:\"view_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:42;a:5:{s:1:\"a\";s:2:\"44\";s:1:\"b\";s:17:\"delete_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:43;a:5:{s:1:\"a\";s:2:\"45\";s:1:\"b\";s:22:\"create_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:44;a:5:{s:1:\"a\";s:2:\"46\";s:1:\"b\";s:20:\"edit_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:45;a:5:{s:1:\"a\";s:2:\"47\";s:1:\"b\";s:20:\"view_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:46;a:5:{s:1:\"a\";s:2:\"48\";s:1:\"b\";s:22:\"delete_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:47;a:5:{s:1:\"a\";s:2:\"49\";s:1:\"b\";s:16:\"create_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:48;a:5:{s:1:\"a\";s:2:\"50\";s:1:\"b\";s:14:\"edit_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:49;a:5:{s:1:\"a\";s:2:\"51\";s:1:\"b\";s:14:\"view_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:50;a:5:{s:1:\"a\";s:2:\"52\";s:1:\"b\";s:16:\"delete_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}}s:5:\"roles\";a:4:{i:0;a:3:{s:1:\"a\";s:1:\"1\";s:1:\"b\";s:5:\"admin\";s:1:\"d\";s:7:\"sanctum\";}i:1;a:3:{s:1:\"a\";s:1:\"2\";s:1:\"b\";s:7:\"manager\";s:1:\"d\";s:7:\"sanctum\";}i:2;a:3:{s:1:\"a\";s:1:\"4\";s:1:\"b\";s:8:\"employee\";s:1:\"d\";s:7:\"sanctum\";}i:3;a:3:{s:1:\"a\";s:1:\"7\";s:1:\"b\";s:10:\"superadmin\";s:1:\"d\";s:7:\"sanctum\";}}}', 1767316698),
('siteapp-cache-lv:v3.21.1:file:1d09400b-laravel.log:ecf8427e:chunk:0', 'a:13:{i:1767316035;a:1:{s:5:\"ERROR\";a:1:{i:0;i:0;}}i:1767316053;a:1:{s:5:\"ERROR\";a:1:{i:1;i:36562;}}i:1767316174;a:1:{s:5:\"ERROR\";a:1:{i:2;i:53319;}}i:1767316394;a:1:{s:5:\"ERROR\";a:1:{i:3;i:89881;}}i:1767361137;a:1:{s:5:\"ERROR\";a:1:{i:4;i:106638;}}i:1767362691;a:1:{s:5:\"ERROR\";a:1:{i:5;i:106953;}}i:1767362886;a:1:{s:5:\"ERROR\";a:1:{i:6;i:118874;}}i:1767362939;a:1:{s:5:\"ERROR\";a:1:{i:7;i:130023;}}i:1767366731;a:1:{s:5:\"ERROR\";a:1:{i:8;i:141172;}}i:1767366732;a:1:{s:5:\"ERROR\";a:2:{i:9;i:154557;i:10;i:167942;}}i:1767366733;a:1:{s:5:\"ERROR\";a:1:{i:11;i:181327;}}i:1767366735;a:1:{s:5:\"ERROR\";a:1:{i:12;i:194712;}}i:1767366736;a:1:{s:5:\"ERROR\";a:1:{i:13;i:208097;}}}', 1767971830),
('siteapp-cache-lv:v3.21.1:file:1d09400b-laravel.log:ecf8427e:metadata', 'a:9:{s:5:\"query\";N;s:10:\"identifier\";s:8:\"ecf8427e\";s:26:\"last_scanned_file_position\";i:221482;s:18:\"last_scanned_index\";i:14;s:24:\"next_log_index_to_create\";i:14;s:14:\"max_chunk_size\";i:50000;s:19:\"current_chunk_index\";i:0;s:17:\"chunk_definitions\";a:0:{}s:24:\"current_chunk_definition\";a:5:{s:5:\"index\";i:0;s:4:\"size\";i:14;s:18:\"earliest_timestamp\";i:1767316035;s:16:\"latest_timestamp\";i:1767366736;s:12:\"level_counts\";a:1:{s:5:\"ERROR\";i:14;}}}', 1767971830),
('siteapp-cache-lv:v3.21.1:file:1d09400b-laravel.log:metadata', 'a:8:{s:4:\"type\";s:7:\"laravel\";s:4:\"name\";s:11:\"laravel.log\";s:4:\"path\";s:52:\"C:\\xampp\\htdocs\\SiteApp\\API\\storage\\logs\\laravel.log\";s:4:\"size\";i:221482;s:18:\"earliest_timestamp\";i:1767316035;s:16:\"latest_timestamp\";i:1767366736;s:26:\"last_scanned_file_position\";i:221482;s:15:\"related_indices\";a:1:{s:8:\"ecf8427e\";a:2:{s:5:\"query\";N;s:26:\"last_scanned_file_position\";i:221482;}}}', 1767971830),
('siteapp-cache-lv:v3.21.1:file:c9a95d09-laravel.log:ecf8427e:chunk:0', 'a:57:{i:1767316035;a:1:{s:5:\"ERROR\";a:1:{i:0;i:0;}}i:1767316053;a:1:{s:5:\"ERROR\";a:1:{i:1;i:36562;}}i:1767316174;a:1:{s:5:\"ERROR\";a:1:{i:2;i:53319;}}i:1767316394;a:1:{s:5:\"ERROR\";a:1:{i:3;i:89881;}}i:1767361137;a:1:{s:5:\"ERROR\";a:1:{i:4;i:106638;}}i:1767362691;a:1:{s:5:\"ERROR\";a:1:{i:5;i:106953;}}i:1767362886;a:1:{s:5:\"ERROR\";a:1:{i:6;i:118874;}}i:1767362939;a:1:{s:5:\"ERROR\";a:1:{i:7;i:130023;}}i:1767366731;a:1:{s:5:\"ERROR\";a:1:{i:8;i:141172;}}i:1767366732;a:1:{s:5:\"ERROR\";a:2:{i:9;i:154557;i:10;i:167942;}}i:1767366733;a:1:{s:5:\"ERROR\";a:1:{i:11;i:181327;}}i:1767366735;a:1:{s:5:\"ERROR\";a:1:{i:12;i:194712;}}i:1767366736;a:1:{s:5:\"ERROR\";a:1:{i:13;i:208097;}}i:1767398699;a:1:{s:4:\"INFO\";a:1:{i:14;i:221482;}}i:1767434094;a:1:{s:4:\"INFO\";a:1:{i:15;i:221575;}}i:1767445586;a:1:{s:4:\"INFO\";a:1:{i:16;i:221668;}}i:1767450573;a:1:{s:5:\"ERROR\";a:1:{i:17;i:221761;}}i:1767452113;a:1:{s:5:\"ERROR\";a:1:{i:18;i:229672;}}i:1767454327;a:1:{s:5:\"ERROR\";a:1:{i:19;i:255105;}}i:1767454328;a:1:{s:5:\"ERROR\";a:1:{i:20;i:279586;}}i:1767455958;a:1:{s:5:\"ERROR\";a:2:{i:21;i:304067;i:22;i:328548;}}i:1767477866;a:1:{s:5:\"ERROR\";a:1:{i:23;i:353029;}}i:1767477867;a:1:{s:5:\"ERROR\";a:1:{i:24;i:376295;}}i:1767479634;a:1:{s:5:\"ERROR\";a:1:{i:25;i:399561;}}i:1767479635;a:1:{s:5:\"ERROR\";a:1:{i:26;i:422827;}}i:1767479682;a:1:{s:5:\"ERROR\";a:1:{i:27;i:446093;}}i:1767479683;a:1:{s:5:\"ERROR\";a:1:{i:28;i:471985;}}i:1767481161;a:1:{s:5:\"ERROR\";a:1:{i:29;i:497877;}}i:1767482106;a:1:{s:5:\"ERROR\";a:1:{i:30;i:524268;}}i:1767482615;a:1:{s:5:\"ERROR\";a:1:{i:31;i:550647;}}i:1767626280;a:1:{s:5:\"ERROR\";a:1:{i:32;i:577130;}}i:1767626281;a:1:{s:5:\"ERROR\";a:1:{i:33;i:599662;}}i:1767626934;a:1:{s:5:\"ERROR\";a:1:{i:34;i:622194;}}i:1767626935;a:1:{s:5:\"ERROR\";a:1:{i:35;i:644726;}}i:1767635801;a:1:{s:5:\"ERROR\";a:1:{i:36;i:667258;}}i:1767635802;a:1:{s:5:\"ERROR\";a:1:{i:37;i:678112;}}i:1767635870;a:1:{s:5:\"ERROR\";a:1:{i:38;i:688966;}}i:1767635871;a:1:{s:5:\"ERROR\";a:1:{i:39;i:699891;}}i:1767635914;a:1:{s:5:\"ERROR\";a:2:{i:40;i:710816;i:41;i:721741;}}i:1767635994;a:1:{s:5:\"ERROR\";a:1:{i:42;i:732666;}}i:1767635995;a:1:{s:5:\"ERROR\";a:1:{i:43;i:759481;}}i:1767637144;a:1:{s:5:\"ERROR\";a:1:{i:44;i:786296;}}i:1767637145;a:1:{s:5:\"ERROR\";a:1:{i:45;i:813111;}}i:1767646506;a:1:{s:5:\"ERROR\";a:2:{i:46;i:839926;i:47;i:851316;}}i:1767646579;a:1:{s:5:\"ERROR\";a:1:{i:48;i:862706;}}i:1767648765;a:1:{s:5:\"ERROR\";a:1:{i:49;i:874096;}}i:1767648766;a:1:{s:5:\"ERROR\";a:1:{i:50;i:884318;}}i:1767648767;a:1:{s:5:\"ERROR\";a:2:{i:51;i:894540;i:52;i:904762;}}i:1767659384;a:1:{s:5:\"ERROR\";a:1:{i:53;i:914984;}}i:1767659495;a:1:{s:5:\"ERROR\";a:1:{i:54;i:925920;}}i:1767692081;a:1:{s:4:\"INFO\";a:1:{i:55;i:937397;}}i:1767696649;a:1:{s:5:\"ERROR\";a:1:{i:56;i:937490;}}i:1767735926;a:1:{s:5:\"ERROR\";a:1:{i:57;i:962319;}}i:1767735927;a:1:{s:5:\"ERROR\";a:2:{i:58;i:962701;i:59;i:963083;}}i:1767735983;a:1:{s:5:\"ERROR\";a:1:{i:60;i:963465;}}i:1767735984;a:1:{s:5:\"ERROR\";a:1:{i:61;i:963847;}}i:1767735985;a:1:{s:5:\"ERROR\";a:1:{i:62;i:964229;}}}', 1768340794),
('siteapp-cache-lv:v3.21.1:file:c9a95d09-laravel.log:ecf8427e:metadata', 'a:9:{s:5:\"query\";N;s:10:\"identifier\";s:8:\"ecf8427e\";s:26:\"last_scanned_file_position\";i:964611;s:18:\"last_scanned_index\";i:63;s:24:\"next_log_index_to_create\";i:63;s:14:\"max_chunk_size\";i:50000;s:19:\"current_chunk_index\";i:0;s:17:\"chunk_definitions\";a:0:{}s:24:\"current_chunk_definition\";a:5:{s:5:\"index\";i:0;s:4:\"size\";i:63;s:18:\"earliest_timestamp\";i:1767316035;s:16:\"latest_timestamp\";i:1767735985;s:12:\"level_counts\";a:2:{s:5:\"ERROR\";i:59;s:4:\"INFO\";i:4;}}}', 1768340794),
('siteapp-cache-lv:v3.21.1:file:c9a95d09-laravel.log:metadata', 'a:8:{s:4:\"type\";s:7:\"laravel\";s:4:\"name\";s:11:\"laravel.log\";s:4:\"path\";s:63:\"/home1/codekal2/siteapi.codekali.co.ke/storage/logs/laravel.log\";s:4:\"size\";i:964611;s:18:\"earliest_timestamp\";i:1767316035;s:16:\"latest_timestamp\";i:1767735985;s:26:\"last_scanned_file_position\";i:964611;s:15:\"related_indices\";a:1:{s:8:\"ecf8427e\";a:2:{s:5:\"query\";N;s:26:\"last_scanned_file_position\";i:964611;}}}', 1768340794),
('siteapp-cache-site_settings', 'O:18:\"App\\Models\\Setting\":33:{s:13:\"\0*\0connection\";s:5:\"mysql\";s:8:\"\0*\0table\";s:8:\"settings\";s:13:\"\0*\0primaryKey\";s:2:\"id\";s:10:\"\0*\0keyType\";s:3:\"int\";s:12:\"incrementing\";b:1;s:7:\"\0*\0with\";a:0:{}s:12:\"\0*\0withCount\";a:0:{}s:19:\"preventsLazyLoading\";b:0;s:10:\"\0*\0perPage\";i:15;s:6:\"exists\";b:1;s:18:\"wasRecentlyCreated\";b:0;s:28:\"\0*\0escapeWhenCastingToString\";b:0;s:13:\"\0*\0attributes\";a:11:{s:2:\"id\";s:1:\"1\";s:9:\"site_name\";s:7:\"SiteApp\";s:12:\"site_tagline\";s:10:\"Full stack\";s:9:\"site_logo\";s:44:\"bATj3Ryp7vP2Rfy4v6KgJrH5m5b6WgTMFCpQZCPv.png\";s:12:\"site_favicon\";s:44:\"CV7IWEfLjZcjhZYRGqGX3MGFbwfb7CnzGrSHnCH4.png\";s:16:\"site_description\";s:174:\"The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.\";s:11:\"admin_email\";s:16:\"info@siteapp.com\";s:12:\"social_links\";s:175:\"{\"facebook\":\"https:\\/\\/facebook.com\\/siteapp\",\"twitter\":\"https:\\/\\/x.com\\/siteapp\",\"instagram\":\"https:\\/\\/instagram.com\\/siteapp\",\"linkedin\":\"https:\\/\\/linkedin.com\\/siteapp\"}\";s:13:\"custom_fields\";N;s:10:\"created_at\";s:19:\"2026-01-05 15:28:14\";s:10:\"updated_at\";s:19:\"2026-01-06 12:35:26\";}s:11:\"\0*\0original\";a:11:{s:2:\"id\";s:1:\"1\";s:9:\"site_name\";s:7:\"SiteApp\";s:12:\"site_tagline\";s:10:\"Full stack\";s:9:\"site_logo\";s:44:\"bATj3Ryp7vP2Rfy4v6KgJrH5m5b6WgTMFCpQZCPv.png\";s:12:\"site_favicon\";s:44:\"CV7IWEfLjZcjhZYRGqGX3MGFbwfb7CnzGrSHnCH4.png\";s:16:\"site_description\";s:174:\"The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.\";s:11:\"admin_email\";s:16:\"info@siteapp.com\";s:12:\"social_links\";s:175:\"{\"facebook\":\"https:\\/\\/facebook.com\\/siteapp\",\"twitter\":\"https:\\/\\/x.com\\/siteapp\",\"instagram\":\"https:\\/\\/instagram.com\\/siteapp\",\"linkedin\":\"https:\\/\\/linkedin.com\\/siteapp\"}\";s:13:\"custom_fields\";N;s:10:\"created_at\";s:19:\"2026-01-05 15:28:14\";s:10:\"updated_at\";s:19:\"2026-01-06 12:35:26\";}s:10:\"\0*\0changes\";a:0:{}s:11:\"\0*\0previous\";a:0:{}s:8:\"\0*\0casts\";a:2:{s:12:\"social_links\";s:5:\"array\";s:13:\"custom_fields\";s:5:\"array\";}s:17:\"\0*\0classCastCache\";a:0:{}s:21:\"\0*\0attributeCastCache\";a:0:{}s:13:\"\0*\0dateFormat\";N;s:10:\"\0*\0appends\";a:0:{}s:19:\"\0*\0dispatchesEvents\";a:0:{}s:14:\"\0*\0observables\";a:0:{}s:12:\"\0*\0relations\";a:0:{}s:10:\"\0*\0touches\";a:0:{}s:27:\"\0*\0relationAutoloadCallback\";N;s:26:\"\0*\0relationAutoloadContext\";N;s:10:\"timestamps\";b:1;s:13:\"usesUniqueIds\";b:0;s:9:\"\0*\0hidden\";a:0:{}s:10:\"\0*\0visible\";a:0:{}s:11:\"\0*\0fillable\";a:8:{i:0;s:9:\"site_name\";i:1;s:12:\"site_tagline\";i:2;s:9:\"site_logo\";i:3;s:12:\"site_favicon\";i:4;s:16:\"site_description\";i:5;s:11:\"admin_email\";i:6;s:12:\"social_links\";i:7;s:13:\"custom_fields\";}s:10:\"\0*\0guarded\";a:1:{i:0;s:1:\"*\";}}', 1767788613),
('siteapp-cache-spatie.permission.cache', 'a:3:{s:5:\"alias\";a:5:{s:1:\"a\";s:2:\"id\";s:1:\"b\";s:4:\"name\";s:1:\"c\";s:19:\"permission_group_id\";s:1:\"d\";s:10:\"guard_name\";s:1:\"r\";s:5:\"roles\";}s:11:\"permissions\";a:66:{i:0;a:5:{s:1:\"a\";s:1:\"1\";s:1:\"b\";s:14:\"view_dashboard\";s:1:\"c\";s:1:\"6\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:1;a:5:{s:1:\"a\";s:1:\"2\";s:1:\"b\";s:12:\"edit_profile\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:2;a:5:{s:1:\"a\";s:1:\"3\";s:1:\"b\";s:10:\"view_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:3;a:5:{s:1:\"a\";s:1:\"4\";s:1:\"b\";s:14:\"view_analytics\";s:1:\"c\";s:1:\"5\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:4;a:5:{s:1:\"a\";s:1:\"5\";s:1:\"b\";s:10:\"view_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:5;a:5:{s:1:\"a\";s:1:\"6\";s:1:\"b\";s:16:\"view_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:6;a:5:{s:1:\"a\";s:1:\"7\";s:1:\"b\";s:13:\"view_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:7;a:5:{s:1:\"a\";s:1:\"9\";s:1:\"b\";s:21:\"view_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:8;a:5:{s:1:\"a\";s:2:\"10\";s:1:\"b\";s:21:\"view_user_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:9;a:5:{s:1:\"a\";s:2:\"11\";s:1:\"b\";s:10:\"view_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:10;a:5:{s:1:\"a\";s:2:\"12\";s:1:\"b\";s:22:\"view_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:11;a:5:{s:1:\"a\";s:2:\"13\";s:1:\"b\";s:15:\"create_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:12;a:5:{s:1:\"a\";s:2:\"14\";s:1:\"b\";s:13:\"edit_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:13;a:5:{s:1:\"a\";s:2:\"15\";s:1:\"b\";s:15:\"delete_projects\";s:1:\"c\";s:1:\"9\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:14;a:5:{s:1:\"a\";s:2:\"16\";s:1:\"b\";s:24:\"create_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:15;a:5:{s:1:\"a\";s:2:\"17\";s:1:\"b\";s:22:\"edit_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:16;a:5:{s:1:\"a\";s:2:\"18\";s:1:\"b\";s:24:\"delete_permission_groups\";s:1:\"c\";s:2:\"10\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:17;a:5:{s:1:\"a\";s:2:\"19\";s:1:\"b\";s:16:\"edit_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:18;a:5:{s:1:\"a\";s:2:\"20\";s:1:\"b\";s:18:\"delete_permissions\";s:1:\"c\";s:1:\"2\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:19;a:5:{s:1:\"a\";s:2:\"21\";s:1:\"b\";s:12:\"create_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:20;a:5:{s:1:\"a\";s:2:\"22\";s:1:\"b\";s:10:\"edit_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:21;a:5:{s:1:\"a\";s:2:\"23\";s:1:\"b\";s:12:\"delete_tasks\";s:1:\"c\";s:1:\"8\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:22;a:5:{s:1:\"a\";s:2:\"24\";s:1:\"b\";s:12:\"create_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:23;a:5:{s:1:\"a\";s:2:\"25\";s:1:\"b\";s:18:\"view_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:24;a:5:{s:1:\"a\";s:2:\"26\";s:1:\"b\";s:20:\"create_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:25;a:5:{s:1:\"a\";s:2:\"27\";s:1:\"b\";s:18:\"edit_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:26;a:5:{s:1:\"a\";s:2:\"28\";s:1:\"b\";s:20:\"delete_task_comments\";s:1:\"c\";s:2:\"12\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:27;a:5:{s:1:\"a\";s:2:\"29\";s:1:\"b\";s:18:\"view_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:28;a:5:{s:1:\"a\";s:2:\"30\";s:1:\"b\";s:18:\"edit_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:29;a:5:{s:1:\"a\";s:2:\"31\";s:1:\"b\";s:20:\"create_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:30;a:5:{s:1:\"a\";s:2:\"32\";s:1:\"b\";s:20:\"delete_notifications\";s:1:\"c\";s:2:\"11\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:31;a:5:{s:1:\"a\";s:2:\"33\";s:1:\"b\";s:23:\"create_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:32;a:5:{s:1:\"a\";s:2:\"34\";s:1:\"b\";s:21:\"edit_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:33;a:5:{s:1:\"a\";s:2:\"35\";s:1:\"b\";s:23:\"delete_role_permissions\";s:1:\"c\";s:1:\"7\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:34;a:5:{s:1:\"a\";s:2:\"36\";s:1:\"b\";s:12:\"create_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:35;a:5:{s:1:\"a\";s:2:\"37\";s:1:\"b\";s:10:\"edit_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:36;a:5:{s:1:\"a\";s:2:\"38\";s:1:\"b\";s:12:\"delete_roles\";s:1:\"c\";s:1:\"1\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:37;a:5:{s:1:\"a\";s:2:\"39\";s:1:\"b\";s:10:\"edit_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:38;a:5:{s:1:\"a\";s:2:\"40\";s:1:\"b\";s:12:\"delete_users\";s:1:\"c\";s:1:\"4\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:2;i:2;i:7;}}i:39;a:5:{s:1:\"a\";s:2:\"41\";s:1:\"b\";s:17:\"create_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:40;a:5:{s:1:\"a\";s:2:\"42\";s:1:\"b\";s:15:\"edit_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:41;a:5:{s:1:\"a\";s:2:\"43\";s:1:\"b\";s:15:\"view_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:42;a:5:{s:1:\"a\";s:2:\"44\";s:1:\"b\";s:17:\"delete_blog_posts\";s:1:\"c\";s:2:\"13\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:43;a:5:{s:1:\"a\";s:2:\"45\";s:1:\"b\";s:22:\"create_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:44;a:5:{s:1:\"a\";s:2:\"46\";s:1:\"b\";s:20:\"edit_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:45;a:5:{s:1:\"a\";s:2:\"47\";s:1:\"b\";s:20:\"view_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:46;a:5:{s:1:\"a\";s:2:\"48\";s:1:\"b\";s:22:\"delete_blog_categories\";s:1:\"c\";s:2:\"14\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:47;a:5:{s:1:\"a\";s:2:\"49\";s:1:\"b\";s:16:\"create_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:48;a:5:{s:1:\"a\";s:2:\"50\";s:1:\"b\";s:14:\"edit_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:49;a:5:{s:1:\"a\";s:2:\"51\";s:1:\"b\";s:14:\"view_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:50;a:5:{s:1:\"a\";s:2:\"52\";s:1:\"b\";s:16:\"delete_blog_tags\";s:1:\"c\";s:2:\"15\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:51;a:5:{s:1:\"a\";s:2:\"53\";s:1:\"b\";s:20:\"create_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:52;a:5:{s:1:\"a\";s:2:\"54\";s:1:\"b\";s:18:\"edit_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:53;a:5:{s:1:\"a\";s:2:\"55\";s:1:\"b\";s:18:\"view_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:54;a:5:{s:1:\"a\";s:2:\"56\";s:1:\"b\";s:20:\"delete_blog_comments\";s:1:\"c\";s:2:\"16\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:55;a:5:{s:1:\"a\";s:2:\"57\";s:1:\"b\";s:12:\"create_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:56;a:5:{s:1:\"a\";s:2:\"58\";s:1:\"b\";s:10:\"edit_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:57;a:5:{s:1:\"a\";s:2:\"59\";s:1:\"b\";s:10:\"view_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:58;a:5:{s:1:\"a\";s:2:\"60\";s:1:\"b\";s:12:\"delete_pages\";s:1:\"c\";s:2:\"17\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:59;a:5:{s:1:\"a\";s:2:\"61\";s:1:\"b\";s:12:\"create_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:60;a:5:{s:1:\"a\";s:2:\"62\";s:1:\"b\";s:10:\"view_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:61;a:5:{s:1:\"a\";s:2:\"63\";s:1:\"b\";s:12:\"delete_media\";s:1:\"c\";s:2:\"18\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}i:62;a:5:{s:1:\"a\";s:2:\"64\";s:1:\"b\";s:15:\"create_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:3:{i:0;i:1;i:1;i:4;i:2;i:7;}}i:63;a:5:{s:1:\"a\";s:2:\"65\";s:1:\"b\";s:13:\"edit_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:64;a:5:{s:1:\"a\";s:2:\"66\";s:1:\"b\";s:13:\"view_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:4:{i:0;i:1;i:1;i:2;i:2;i:4;i:3;i:7;}}i:65;a:5:{s:1:\"a\";s:2:\"67\";s:1:\"b\";s:15:\"delete_settings\";s:1:\"c\";s:2:\"19\";s:1:\"d\";s:7:\"sanctum\";s:1:\"r\";a:2:{i:0;i:1;i:1;i:7;}}}s:5:\"roles\";a:4:{i:0;a:3:{s:1:\"a\";s:1:\"1\";s:1:\"b\";s:5:\"admin\";s:1:\"d\";s:7:\"sanctum\";}i:1;a:3:{s:1:\"a\";s:1:\"2\";s:1:\"b\";s:7:\"manager\";s:1:\"d\";s:7:\"sanctum\";}i:2;a:3:{s:1:\"a\";s:1:\"4\";s:1:\"b\";s:8:\"employee\";s:1:\"d\";s:7:\"sanctum\";}i:3;a:3:{s:1:\"a\";s:1:\"7\";s:1:\"b\";s:10:\"superadmin\";s:1:\"d\";s:7:\"sanctum\";}}}', 1767827821);

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `slug`, `created_at`, `updated_at`) VALUES
(1, 'Web Design', 'web-design', '2026-01-13 02:09:22', '2026-01-13 02:13:17'),
(2, 'Graphic Design', 'graphic-design', '2026-01-13 02:38:07', '2026-01-13 02:49:33'),
(3, 'Web Development', 'web-development', '2026-01-13 02:41:40', '2026-01-13 11:06:31'),
(4, 'Mobile App Development', 'mobile-app-development', '2026-01-13 11:10:29', '2026-01-13 11:10:55');

-- --------------------------------------------------------

--
-- Table structure for table `constituencies`
--

CREATE TABLE `constituencies` (
  `id` int(11) NOT NULL,
  `county_id` varchar(255) DEFAULT NULL,
  `subcounty_id` int(11) NOT NULL,
  `name` varchar(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `constituencies`
--

INSERT INTO `constituencies` (`id`, `county_id`, `subcounty_id`, `name`) VALUES
(1, '1', 1, 'changamwe'),
(6, '1', 2, 'jomvu'),
(9, '1', 3, 'kisauni'),
(16, '1', 4, 'nyali'),
(21, '1', 5, 'likoni'),
(26, '1', 6, 'mvita'),
(31, '2', 7, 'msambweni'),
(35, '2', 8, 'lungalunga'),
(39, '2', 9, 'matuga'),
(44, '2', 10, 'kinango'),
(51, '3', 11, 'kilifi north'),
(58, '3', 12, 'kilifi south'),
(63, '3', 13, 'kaloleni'),
(67, '3', 14, 'rabai'),
(71, '3', 15, 'ganze'),
(75, '3', 16, 'malindi'),
(80, '3', 17, 'magarini'),
(86, '4', 18, 'garsen'),
(92, '4', 19, 'galole'),
(96, '4', 20, 'bura'),
(101, '5', 21, 'lamu east'),
(104, '5', 22, 'lamu west'),
(111, '6', 23, 'taveta'),
(116, '6', 24, 'wundanyi'),
(120, '6', 25, 'mwatate'),
(125, '6', 26, 'voi'),
(131, '7', 27, 'garissa township'),
(135, '7', 28, 'balambala'),
(140, '7', 29, 'lagdera'),
(146, '7', 30, 'dadaab'),
(152, '7', 31, 'fafi'),
(157, '7', 32, 'ijara'),
(161, '8', 33, 'wajir north'),
(168, '8', 34, 'wajir east'),
(172, '8', 35, 'tarbaj'),
(176, '8', 36, 'wajir west'),
(180, '8', 37, 'eldas'),
(184, '8', 38, 'wajir south'),
(191, '9', 39, 'mandera west'),
(196, '9', 40, 'banissa'),
(201, '9', 41, 'mandera north'),
(206, '9', 42, 'mandera south'),
(211, '9', 43, 'mandera east'),
(216, '9', 44, 'lafey'),
(221, '10', 45, 'moyale'),
(228, '10', 46, 'north horr'),
(233, '10', 47, 'saku'),
(236, '10', 48, 'laisamis'),
(241, '11', 49, 'isiolo north'),
(248, '11', 50, 'isiolo south'),
(251, '12', 51, 'igembe south'),
(256, '12', 52, 'igembe central'),
(261, '12', 53, 'igembe north'),
(266, '12', 54, 'tigania west'),
(271, '12', 55, 'tigania east'),
(276, '12', 56, 'north imenti'),
(281, '12', 57, 'buuri'),
(286, '12', 58, 'central imenti'),
(290, '12', 59, 'south imenti'),
(296, '13', 60, 'maara'),
(301, '13', 61, 'chuka/igambang\'om'),
(306, '13', 62, 'tharaka'),
(311, '14', 63, 'manyatta'),
(317, '14', 64, 'runyenjes'),
(323, '14', 65, 'mbeere south'),
(328, '14', 66, 'mbeere north'),
(331, '15', 67, 'mwingi north'),
(336, '15', 68, 'mwingi west'),
(340, '15', 69, 'mwingi central'),
(346, '15', 289, 'kitui west'),
(350, '15', 70, 'kitui rural'),
(354, '15', 71, 'kitui central'),
(359, '15', 72, 'kitui east'),
(365, '15', 73, 'kitui south'),
(371, '16', 74, 'masinga'),
(376, '16', 75, 'yatta'),
(381, '16', 76, 'kangundo'),
(385, '16', 77, 'matungulu'),
(390, '16', 78, 'kathiani'),
(394, '16', 79, 'mavoko'),
(398, '16', 80, 'machakos town'),
(405, '16', 81, 'mwala'),
(411, '17', 82, 'mbooni'),
(417, '17', 83, 'kilome'),
(420, '17', 84, 'kaiti'),
(424, '17', 85, 'makueni'),
(431, '17', 86, 'kibwezi west'),
(437, '17', 87, 'kibwezi east'),
(441, '18', 88, 'kinangop'),
(449, '18', 89, 'kipipiri'),
(453, '18', 90, 'ol kalou'),
(458, '18', 91, 'ol jorok'),
(462, '18', 92, 'ndaragwa'),
(466, '19', 93, 'tetu'),
(469, '19', 94, 'kieni'),
(477, '19', 95, 'mathira'),
(483, '19', 96, 'othaya'),
(487, '19', 97, 'mukurweini'),
(491, '19', 98, 'nyeri town'),
(496, '20', 99, 'mwea'),
(504, '20', 100, 'gichugu'),
(509, '20', 101, 'ndia'),
(512, '20', 102, 'kirinyaga central'),
(516, '21', 103, 'kangema'),
(519, '21', 104, 'mathioya'),
(522, '21', 105, 'kiharu'),
(528, '21', 106, 'kigumo'),
(533, '21', 107, 'maragwa'),
(539, '21', 108, 'kandara'),
(545, '21', 109, 'gatanga'),
(551, '22', 110, 'gatundu south'),
(555, '22', 111, 'gatundu north'),
(559, '22', 112, 'juja'),
(564, '22', 113, 'thika town'),
(569, '22', 114, 'ruiru'),
(577, '22', 115, 'githunguri'),
(582, '22', 116, 'kiambu'),
(586, '22', 117, 'kiambaa'),
(591, '22', 118, 'kabete'),
(596, '22', 119, 'kikuyu'),
(601, '22', 120, 'limuru'),
(606, '22', 121, 'lari'),
(611, '23', 122, 'turkana north'),
(617, '23', 123, 'turkana west'),
(624, '23', 124, 'turkana central'),
(629, '23', 125, 'loima'),
(633, '23', 126, 'turkana south'),
(638, '23', 127, 'turkana east'),
(641, '24', 128, 'kapenguria'),
(647, '24', 129, 'sigor'),
(651, '24', 130, 'kacheliba'),
(657, '24', 131, 'pokot south'),
(661, '25', 132, 'samburu west'),
(666, '25', 133, 'samburu north'),
(672, '25', 134, 'samburu east'),
(676, '26', 135, 'kwanza'),
(680, '26', 136, 'endebess'),
(683, '26', 137, 'saboti'),
(688, '26', 138, 'kiminini'),
(694, '26', 139, 'cherangany'),
(701, '27', 140, 'soy'),
(708, '27', 141, 'turbo'),
(714, '27', 142, 'moiben'),
(719, '27', 143, 'ainabkoi'),
(722, '27', 144, 'kapseret'),
(727, '27', 145, 'kesses'),
(731, '28', 146, 'marakwet east'),
(735, '28', 147, 'marakwet west'),
(741, '28', 148, 'keiyo north'),
(745, '28', 149, 'keiyo south'),
(751, '29', 150, 'tinderet'),
(755, '29', 151, 'aldai'),
(761, '29', 152, 'nandi hills'),
(765, '29', 153, 'chesumei'),
(770, '29', 154, 'emgwen'),
(774, '29', 155, 'mosop'),
(781, '30', 156, 'tiaty'),
(788, '30', 157, 'baringo  north'),
(793, '30', 158, 'baringo central'),
(798, '30', 159, 'baringo south'),
(802, '30', 160, 'mogotio'),
(805, '30', 161, 'eldama ravine'),
(811, '31', 162, 'laikipia west'),
(817, '31', 163, 'laikipia east'),
(822, '31', 164, 'laikipia north'),
(826, '32', 165, 'molo'),
(830, '32', 166, 'njoro'),
(836, '32', 167, 'naivasha'),
(844, '32', 168, 'gilgil'),
(849, '32', 169, 'kuresoi south'),
(853, '32', 170, 'kuresoi north'),
(857, '32', 171, 'subukia'),
(860, '32', 172, 'rongai'),
(865, '32', 173, 'bahati'),
(870, '32', 174, 'nakuru town west'),
(876, '32', 175, 'nakuru town east'),
(881, '33', 176, 'kilgoris'),
(887, '33', 177, 'emurua dikirr'),
(891, '33', 178, 'narok north'),
(897, '33', 179, 'narok east'),
(901, '33', 180, 'narok south'),
(907, '33', 181, 'narok west'),
(911, '34', 182, 'kajiado north'),
(916, '34', 183, 'kajiado central'),
(921, '34', 184, 'kajiado east'),
(926, '34', 185, 'kajiado west'),
(931, '34', 186, 'kajiado south'),
(936, '35', 187, 'kipkelion east'),
(940, '35', 188, 'kipkelion west'),
(944, '35', 189, 'ainamoi'),
(950, '35', 190, 'bureti'),
(957, '35', 191, 'belgut'),
(962, '35', 192, 'sigowet/soin'),
(966, '36', 193, 'sotik'),
(971, '36', 194, 'chepalungu'),
(976, '36', 195, 'bomet east'),
(981, '36', 196, 'bomet central'),
(986, '36', 197, 'konoin'),
(991, '37', 198, 'lugari'),
(997, '37', 199, 'likuyani'),
(1002, '37', 200, 'malava'),
(1009, '37', 201, 'lurambi'),
(1015, '37', 202, 'navakholo'),
(1020, '37', 203, 'mumias west'),
(1024, '37', 204, 'mumias east'),
(1027, '37', 205, 'matungu'),
(1032, '37', 206, 'butere'),
(1037, '37', 207, 'khwisero'),
(1041, '37', 208, 'shinyalu'),
(1047, '37', 209, 'ikolomani'),
(1051, '38', 210, 'vihiga'),
(1055, '38', 211, 'sabatia'),
(1061, '38', 212, 'hamisi'),
(1068, '38', 213, 'luanda'),
(1073, '38', 214, 'emuhaya'),
(1076, '39', 215, 'mt.elgon'),
(1082, '39', 216, 'sirisia'),
(1085, '39', 217, 'kabuchai'),
(1089, '39', 218, 'bumula'),
(1096, '39', 219, 'kanduyi'),
(1104, '39', 220, 'webuye east'),
(1107, '39', 221, 'webuye west'),
(1111, '39', 222, 'kimilili'),
(1115, '39', 223, 'tongaren'),
(1121, '40', 224, 'teso north'),
(1127, '40', 225, 'teso south'),
(1133, '40', 226, 'nambale'),
(1137, '40', 227, 'matayos'),
(1142, '40', 228, 'butula'),
(1148, '40', 229, 'funyula'),
(1152, '40', 230, 'budalangi'),
(1156, '41', 231, 'ugenya'),
(1160, '41', 290, 'ugunja'),
(1163, '41', 232, 'alego usonga'),
(1169, '41', 233, 'gem'),
(1175, '41', 234, 'bondo'),
(1181, '41', 235, 'rarieda'),
(1186, '42', 236, 'kisumu east'),
(1191, '42', 237, 'kisumu west'),
(1196, '42', 238, 'kisumu central'),
(1202, '42', 239, 'seme'),
(1206, '42', 240, 'nyando'),
(1211, '42', 241, 'muhoroni'),
(1216, '42', 242, 'nyakach'),
(1221, '43', 243, 'kasipul'),
(1226, '43', 244, 'kabondo kasipul'),
(1230, '43', 245, 'karachuonyo'),
(1237, '43', 246, 'rangwe'),
(1241, '43', 247, 'homa bay town'),
(1245, '43', 248, 'ndhiwa'),
(1252, '43', 249, 'mbita'),
(1257, '43', 250, 'suba'),
(1261, '44', 251, 'rongo'),
(1265, '44', 252, 'awendo'),
(1269, '44', 253, 'suna east'),
(1273, '44', 254, 'suna west'),
(1277, '44', 255, 'uriri'),
(1282, '44', 256, 'nyatike'),
(1289, '44', 257, 'kuria west'),
(1296, '44', 258, 'kuria east'),
(1301, '45', 259, 'bonchari'),
(1305, '45', 260, 'south mugirango'),
(1311, '45', 261, 'bomachoge borabu'),
(1315, '45', 262, 'bobasi'),
(1323, '45', 263, 'bomachoge chache'),
(1326, '45', 264, 'nyaribari masaba'),
(1331, '45', 265, 'nyaribari chache'),
(1337, '45', 266, 'kitutu chache north'),
(1341, '45', 267, 'kitutu chache south'),
(1346, '46', 268, 'kitutu masaba'),
(1352, '46', 269, 'west mugirango'),
(1357, '46', 270, 'north mugirango'),
(1362, '46', 271, 'borabu'),
(1366, '47', 272, 'westlands'),
(1371, '47', 273, 'dagoretti north'),
(1376, '47', 274, 'dagoretti south'),
(1381, '47', 275, 'langata'),
(1386, '47', 276, 'kibra'),
(1391, '47', 277, 'roysambu'),
(1396, '47', 278, 'kasarani'),
(1401, '47', 279, 'ruaraka'),
(1406, '47', 280, 'embakasi south'),
(1411, '47', 281, 'embakasi north'),
(1416, '47', 282, 'embakasi central'),
(1421, '47', 283, 'embakasi east'),
(1426, '47', 284, 'embakasi west'),
(1430, '47', 285, 'makadara'),
(1434, '47', 286, 'kamukunji'),
(1439, '47', 287, 'starehe'),
(1445, '47', 288, 'mathare');

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

CREATE TABLE `contacts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `subject` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `ip_address` varchar(255) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `name`, `email`, `subject`, `message`, `ip_address`, `user_agent`, `is_read`, `created_at`, `updated_at`) VALUES
(1, 'Juma', 'juma@gmail.com', 'general', 'I need to setup an account', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 18:02:10', '2025-12-07 18:02:10'),
(2, 'fvfvd', 'dfd@gmail.com', 'support', 'I need support ASAP', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 18:19:39', '2025-12-07 18:19:39'),
(3, 'gggd', 'dgdg@ghg.com', 'feedback', 'Good stuff', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 18:20:16', '2025-12-07 18:20:16'),
(4, 'fdfdf', 'fdfd@gmail.com', 'general', 'Interesting', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 18:33:48', '2025-12-07 18:33:48'),
(5, 'fdfdf', 'ddf@gmail.com', 'support', 'I need support', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 18:34:09', '2025-12-07 18:34:09'),
(6, 'vdcs', 'sff@gmail.com', 'general', 'sdsdsd', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:16:01', '2025-12-07 19:16:01'),
(7, 'ffdf', 'dfd@gmail.com', 'support', 'sdsdsd', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:16:18', '2025-12-07 19:16:18'),
(8, 'sss', 'sdsd@dvd.com', 'feedback', 'dsdsds', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:16:30', '2025-12-07 19:16:30'),
(9, 'fdfdf', 'ddf@gmail.cim', 'general', 'ddf@gmail.cim', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:17:44', '2025-12-07 19:17:44'),
(10, 'ssdsd', 'ddf@gmail.cim', 'business', 'dsddf@gmail.cim', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:17:54', '2025-12-07 19:17:54'),
(11, 'fddggd', 'ffdfd@gmail.com', 'general', 'ffdfd@gmail.com', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:36:18', '2025-12-07 19:36:18'),
(12, 'fsfsfs', 'ffdfd@gmail.com', 'support', 'ffdfd@gmail.com', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:36:29', '2025-12-07 19:36:29'),
(13, 'sdsdds', 'ffdfd@gmail.com', 'business', 'ffdfd@gmail.com', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:36:46', '2025-12-07 19:36:46'),
(14, 'fddfd', 'global@gmail.com', 'general', 'global@gmail.com', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:37:46', '2025-12-07 19:37:46'),
(15, 'sdsdd', 'global@gmail.com', 'support', 'global@gmail.com', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:39:06', '2025-12-07 19:39:06'),
(16, 'global@gmail.com', 'global@gmail.com', 'support', 'global@gmail.com', '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 0, '2025-12-07 19:40:28', '2025-12-07 19:40:28'),
(17, 'Mzito', 'mzito@gmail.com', 'support', 'I need some technical support', '105.29.165.240', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36', 0, '2025-12-27 09:10:45', '2025-12-27 09:10:45');

-- --------------------------------------------------------

--
-- Table structure for table `contracts`
--

CREATE TABLE `contracts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `job_id` bigint(20) UNSIGNED NOT NULL,
  `freelancer_id` bigint(20) UNSIGNED NOT NULL,
  `employer_id` bigint(20) UNSIGNED NOT NULL,
  `status` enum('active','completed','disputed','cancelled') NOT NULL DEFAULT 'active',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `counties`
--

CREATE TABLE `counties` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;

--
-- Dumping data for table `counties`
--

INSERT INTO `counties` (`id`, `name`) VALUES
(1, 'MOMBASA'),
(2, 'KWALE'),
(3, 'KILIFI'),
(4, 'TANA RIVER'),
(5, 'LAMU'),
(6, 'TAITA TAVETA'),
(7, 'GARISSA'),
(8, 'WAJIR'),
(9, 'MANDERA'),
(10, 'MARSABIT'),
(11, 'ISIOLO'),
(12, 'MERU'),
(13, 'THARAKA-NITHI'),
(14, 'EMBU'),
(15, 'KITUI'),
(16, 'MACHAKOS'),
(17, 'MAKUENI'),
(18, 'NYANDARUA'),
(19, 'NYERI'),
(20, 'KIRINYAGA'),
(21, 'MURANG\'A'),
(22, 'KIAMBU'),
(23, 'TURKANA'),
(24, 'WEST POKOT'),
(25, 'SAMBURU'),
(26, 'TRANS NZOIA'),
(27, 'UASIN GISHU'),
(28, 'ELGEYO/MARAKWET'),
(29, 'NANDI'),
(30, 'BARINGO'),
(31, 'LAIKIPIA'),
(32, 'NAKURU'),
(33, 'NAROK'),
(34, 'KAJIADO'),
(35, 'KERICHO'),
(36, 'BOMET'),
(37, 'KAKAMEGA'),
(38, 'VIHIGA'),
(39, 'BUNGOMA'),
(40, 'BUSIA'),
(41, 'SIAYA'),
(42, 'KISUMU'),
(43, 'HOMA BAY'),
(44, 'MIGORI'),
(45, 'KISII'),
(46, 'NYAMIRA'),
(47, 'NAIROBI');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `budget` decimal(10,2) NOT NULL,
  `deadline` date NOT NULL,
  `category_id` bigint(20) UNSIGNED DEFAULT NULL,
  `status` enum('open','closed','in_progress','completed') NOT NULL DEFAULT 'open',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `jobs`
--

INSERT INTO `jobs` (`id`, `user_id`, `image`, `title`, `description`, `budget`, `deadline`, `category_id`, `status`, `created_at`, `updated_at`) VALUES
(1, 10, 'Opt1rNGD5iDkweL32bmYwO0cuPNAFU5t4x2HFKWS.jpg', 'Fullstack Developer Needed', 'Fullstack Developer Needed', 140000.00, '2026-01-30', 3, 'open', '2026-01-13 16:04:07', '2026-01-15 19:37:04'),
(2, 18, 'mXpYnE5dhvpy0CfYcdfs4ci9bM4n95PYU2IvkhRv.jpg', 'Java & Kotlin Developer', 'Java & Kotlin Developer', 65000.00, '2026-01-26', 4, 'open', '2026-01-14 22:42:39', '2026-01-15 20:13:47'),
(3, 18, 'wuhnGoXUEhNYu9PINuMyXaC7sYInXIPMOLj235w9.jpg', 'Software Engineer', 'Software Engineer', 150000.00, '2026-01-28', 1, 'open', '2026-01-14 23:01:42', '2026-01-14 23:01:42');

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `media`
--

CREATE TABLE `media` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `path` varchar(255) NOT NULL,
  `url` varchar(255) NOT NULL,
  `mime_type` varchar(255) NOT NULL,
  `size` bigint(20) NOT NULL,
  `metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`metadata`)),
  `uploaded_by` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `media`
--

INSERT INTO `media` (`id`, `file_name`, `path`, `url`, `mime_type`, `size`, `metadata`, `uploaded_by`, `created_at`, `updated_at`) VALUES
(1, 'pms6.jpg', 'images/media/dyvyMEIfHHiSihi1QjOBn0sP5KORWRaLMM76u0aA.jpg', 'https://jobsapi.codekali.co.ke/images/media/dyvyMEIfHHiSihi1QjOBn0sP5KORWRaLMM76u0aA.jpg', 'image/jpeg', 223346, NULL, 10, '2026-01-18 11:04:49', '2026-01-18 11:04:49'),
(2, 'pms7.jpg', 'images/media/bL5gK2Fxt15rmcxkyjRAHEPvhJnlQiZdWIDNwSXH.jpg', 'https://jobsapi.codekali.co.ke/images/media/bL5gK2Fxt15rmcxkyjRAHEPvhJnlQiZdWIDNwSXH.jpg', 'image/jpeg', 253343, NULL, 10, '2026-01-18 11:04:52', '2026-01-18 11:04:52'),
(3, 'pms4.jpg', 'images/media/oOJV7ulzOb1jTIzG0ntKQRoRxDu1n7j0N0o1G7cb.jpg', 'https://jobsapi.codekali.co.ke/images/media/oOJV7ulzOb1jTIzG0ntKQRoRxDu1n7j0N0o1G7cb.jpg', 'image/jpeg', 342287, NULL, 10, '2026-01-18 11:04:53', '2026-01-18 11:04:53'),
(4, 'pms11.jpg', 'images/media/5fIZrwyAvLgg0l5bw2l5NWN0Uclz97mNivJe0ilk.jpg', 'https://jobsapi.codekali.co.ke/images/media/5fIZrwyAvLgg0l5bw2l5NWN0Uclz97mNivJe0ilk.jpg', 'image/jpeg', 616455, NULL, 10, '2026-01-18 11:04:54', '2026-01-18 11:04:54'),
(5, 'pms5.jpg', 'images/media/t230P11JbcPZoH4KjTNRnq5fVvqqRSZA1fE3ZOMt.jpg', 'https://jobsapi.codekali.co.ke/images/media/t230P11JbcPZoH4KjTNRnq5fVvqqRSZA1fE3ZOMt.jpg', 'image/jpeg', 360962, NULL, 10, '2026-01-18 11:04:54', '2026-01-18 11:04:54'),
(6, 'pms3.jpg', 'images/media/hgfYauIJOhQOWcZ3OIQYXnjgBeIAjKxuGnCvghkY.jpg', 'https://jobsapi.codekali.co.ke/images/media/hgfYauIJOhQOWcZ3OIQYXnjgBeIAjKxuGnCvghkY.jpg', 'image/jpeg', 379686, NULL, 10, '2026-01-18 11:04:54', '2026-01-18 11:04:54'),
(7, 'pms9.jpg', 'images/media/socHjuAxlEjEcgKBGhOQjK9wNGVYyJlLbiSt7IgS.jpg', 'https://jobsapi.codekali.co.ke/images/media/socHjuAxlEjEcgKBGhOQjK9wNGVYyJlLbiSt7IgS.jpg', 'image/jpeg', 392942, NULL, 10, '2026-01-18 11:04:54', '2026-01-18 11:04:54'),
(8, 'pms8.jpg', 'images/media/eIG08cstLEOMEpHLohIpcAOI6LTqw7dy0r1dQYrg.jpg', 'https://jobsapi.codekali.co.ke/images/media/eIG08cstLEOMEpHLohIpcAOI6LTqw7dy0r1dQYrg.jpg', 'image/jpeg', 356861, NULL, 10, '2026-01-18 11:04:54', '2026-01-18 11:04:54');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `sender_id` bigint(20) UNSIGNED NOT NULL,
  `receiver_id` bigint(20) UNSIGNED NOT NULL,
  `job_id` bigint(20) UNSIGNED DEFAULT NULL,
  `content` text NOT NULL,
  `attachment` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_app_jobs_table', 1),
(4, '2025_10_22_230451_create_permission_tables', 2),
(5, '2025_10_22_230453_create_personal_access_tokens_table', 2),
(6, '2025_10_22_231944_create_political_parties_table', 3),
(7, '2025_10_22_232043_create_campaigns_table', 3),
(8, '2025_10_22_232115_create_voters_table', 4),
(9, '2025_10_22_232153_create_rallies_table', 5),
(10, '2025_10_22_232231_create_notifications_table', 5),
(11, '2025_12_07_123507_create_contacts_table', 5),
(12, '2025_12_22_192556_create_projects_table', 6),
(13, '2025_12_22_210624_create_tasks_table', 6),
(14, '2025_12_22_210650_create_task_comments_table', 6),
(15, '2026_01_01_010506_create_blog_posts_table', 7),
(16, '2026_01_01_014624_create_blog_categories_table', 7),
(17, '2026_01_01_014650_create_blog_tags_table', 7),
(18, '2026_01_01_015008_create_blog_post_tag_table', 7),
(19, '2026_01_01_015128_add_category_id_to_blog_posts_table', 7),
(20, '2026_01_01_022553_add_seo_fields_to_blog_posts_table', 8),
(21, '2026_01_03_214927_create_blog_comments_table', 9),
(22, '2026_01_03_220704_add_parent_id_to_blog_comments_table', 9),
(23, '2026_01_03_231802_make_user_id_nullable_in_blog_comments_table', 10),
(24, '2026_01_03_232016_add_guest_fields_to_blog_comments_table', 11),
(25, '2026_01_04_233817_create_pages_table', 12),
(26, '2026_01_04_233829_create_media_table', 12),
(27, '2026_01_04_233853_create_settings_table', 12),
(29, '2026_01_12_213604_create_categories_table', 13),
(30, '2026_01_12_213634_create_contracts_table', 13),
(32, '2026_01_12_213752_create_messages_table', 14),
(33, '2026_01_12_213822_create_milestones_table', 14),
(34, '2026_01_12_214058_create_payments_table', 14),
(35, '2026_01_12_214129_create_reviews_table', 14),
(36, '2026_01_12_214212_create_skills_table', 14),
(37, '2026_01_11_213710_create_jobs_table', 15),
(38, '2026_01_12_213510_create_bids_table', 15);

-- --------------------------------------------------------

--
-- Table structure for table `milestones`
--

CREATE TABLE `milestones` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `contract_id` bigint(20) UNSIGNED NOT NULL,
  `description` text NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `status` enum('pending','approved','paid','disputed') NOT NULL DEFAULT 'pending',
  `due_date` date DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `model_has_permissions`
--

CREATE TABLE `model_has_permissions` (
  `permission_id` bigint(20) UNSIGNED NOT NULL,
  `model_type` varchar(255) NOT NULL,
  `model_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `model_has_roles`
--

CREATE TABLE `model_has_roles` (
  `role_id` bigint(20) UNSIGNED NOT NULL,
  `model_type` varchar(255) NOT NULL,
  `model_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `model_has_roles`
--

INSERT INTO `model_has_roles` (`role_id`, `model_type`, `model_id`) VALUES
(1, 'App\\Models\\User', 6),
(1, 'App\\Models\\User', 9),
(2, 'App\\Models\\User', 2),
(2, 'App\\Models\\User', 12),
(4, 'App\\Models\\User', 1),
(4, 'App\\Models\\User', 3),
(4, 'App\\Models\\User', 5),
(4, 'App\\Models\\User', 11),
(4, 'App\\Models\\User', 13),
(7, 'App\\Models\\User', 4),
(7, 'App\\Models\\User', 7),
(7, 'App\\Models\\User', 10),
(9, 'App\\Models\\User', 18),
(9, 'App\\Models\\User', 19),
(10, 'App\\Models\\User', 14),
(10, 'App\\Models\\User', 15),
(10, 'App\\Models\\User', 16),
(10, 'App\\Models\\User', 17);

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `type` varchar(255) NOT NULL,
  `data` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`data`)),
  `read_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `type`, `data`, `read_at`, `created_at`, `updated_at`) VALUES
(1, 10, 'App\\Notifications\\NewBid', '{\"message\":\"A new bid of KES 100000 has been placed on your job: Fullstack Developer Needed\",\"bid_id\":5,\"job_id\":\"1\",\"url\":\"\\/jobs\\/1\",\"data\":{\"bid_id\":5,\"job_id\":\"1\",\"job_title\":\"Fullstack Developer Needed\",\"amount\":\"100000\",\"proposal\":\"I am an experienced developer...\",\"bidder_id\":10,\"bidder_name\":\"Sango\",\"created_at\":\"2026-01-13 19:14:09\"}}', NULL, '2026-01-13 16:14:09', '2026-01-13 16:14:09'),
(2, 10, 'App\\Notifications\\NewBid', '{\"message\":\"A new bid of KES 107150 has been placed on your job: Fullstack Developer Needed\",\"bid_id\":6,\"job_id\":\"1\",\"url\":\"\\/jobs\\/1\",\"data\":{\"bid_id\":6,\"job_id\":\"1\",\"job_title\":\"Fullstack Developer Needed\",\"amount\":\"107150\",\"proposal\":\"I am the best dev around...\",\"bidder_id\":10,\"bidder_name\":\"Sango\",\"created_at\":\"2026-01-13 20:35:55\"}}', NULL, '2026-01-13 17:35:57', '2026-01-13 17:35:57'),
(3, 10, 'App\\Notifications\\NewBid', '{\"message\":\"A new bid of KES 100550 has been placed on your job: Fullstack Developer Needed\",\"bid_id\":7,\"job_id\":\"1\",\"url\":\"\\/jobs\\/1\",\"data\":{\"bid_id\":7,\"job_id\":\"1\",\"job_title\":\"Fullstack Developer Needed\",\"amount\":\"100550\",\"proposal\":\"I will deliver...\",\"bidder_id\":16,\"bidder_name\":\"Customer2\",\"created_at\":\"2026-01-14 13:55:11\"}}', NULL, '2026-01-14 10:55:11', '2026-01-14 10:55:11');

-- --------------------------------------------------------

--
-- Table structure for table `pages`
--

CREATE TABLE `pages` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `layout_blocks` longtext DEFAULT NULL,
  `meta_title` varchar(255) DEFAULT NULL,
  `meta_description` text DEFAULT NULL,
  `published` tinyint(1) NOT NULL DEFAULT 0,
  `author_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `milestone_id` bigint(20) UNSIGNED NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `status` enum('pending','completed','failed') NOT NULL DEFAULT 'pending',
  `transaction_id` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `permissions`
--

CREATE TABLE `permissions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `permission_group_id` varchar(255) DEFAULT NULL,
  `guard_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `permissions`
--

INSERT INTO `permissions` (`id`, `name`, `permission_group_id`, `guard_name`, `created_at`, `updated_at`) VALUES
(1, 'view_dashboard', '6', 'sanctum', '2025-11-23 19:30:17', '2025-12-05 22:13:35'),
(2, 'edit_profile', '5', 'sanctum', '2025-11-23 19:30:18', '2025-12-05 21:41:45'),
(3, 'view_users', '4', 'sanctum', '2025-11-23 19:30:18', '2025-12-05 23:00:37'),
(4, 'view_analytics', '5', 'sanctum', '2025-11-23 19:30:19', '2025-12-05 21:41:34'),
(5, 'view_roles', '1', 'sanctum', '2025-11-24 15:17:19', '2025-12-05 22:53:49'),
(6, 'view_permissions', '2', 'sanctum', '2025-11-24 15:18:23', '2025-12-05 22:50:55'),
(7, 'view_projects', '9', 'sanctum', '2025-11-24 15:19:33', '2025-12-22 18:18:50'),
(9, 'view_role_permissions', '7', 'sanctum', '2025-11-28 07:54:02', '2025-12-05 22:54:37'),
(10, 'view_user_permissions', '2', 'sanctum', '2025-11-28 10:03:37', '2025-12-05 23:01:40'),
(11, 'view_tasks', '8', 'sanctum', '2025-11-28 15:43:57', '2025-12-22 18:25:36'),
(12, 'view_permission_groups', '10', 'sanctum', '2025-12-05 22:40:14', '2025-12-05 22:47:00'),
(13, 'create_projects', '9', 'sanctum', '2025-12-05 22:45:04', '2025-12-22 18:19:03'),
(14, 'edit_projects', '9', 'sanctum', '2025-12-05 22:45:34', '2025-12-22 18:19:18'),
(15, 'delete_projects', '9', 'sanctum', '2025-12-05 22:46:12', '2025-12-22 18:19:33'),
(16, 'create_permission_groups', '10', 'sanctum', '2025-12-05 22:48:35', '2025-12-05 22:48:35'),
(17, 'edit_permission_groups', '10', 'sanctum', '2025-12-05 22:49:26', '2025-12-05 22:49:26'),
(18, 'delete_permission_groups', '10', 'sanctum', '2025-12-05 22:49:45', '2025-12-05 22:49:45'),
(19, 'edit_permissions', '2', 'sanctum', '2025-12-05 22:52:16', '2025-12-05 22:52:16'),
(20, 'delete_permissions', '2', 'sanctum', '2025-12-05 22:55:37', '2025-12-05 22:55:37'),
(21, 'create_tasks', '8', 'sanctum', '2025-12-05 22:59:37', '2025-12-22 18:26:35'),
(22, 'edit_tasks', '8', 'sanctum', '2025-12-05 22:59:57', '2025-12-22 18:26:59'),
(23, 'delete_tasks', '8', 'sanctum', '2025-12-05 23:00:19', '2025-12-22 18:27:21'),
(24, 'create_users', '4', 'sanctum', '2025-12-06 04:17:54', '2025-12-06 04:17:54'),
(25, 'view_task_comments', '12', 'sanctum', '2025-12-06 08:17:47', '2025-12-22 18:39:39'),
(26, 'create_task_comments', '12', 'sanctum', '2025-12-06 08:18:04', '2025-12-22 18:40:34'),
(27, 'edit_task_comments', '12', 'sanctum', '2025-12-06 08:18:34', '2025-12-22 18:40:47'),
(28, 'delete_task_comments', '12', 'sanctum', '2025-12-06 08:19:16', '2025-12-22 18:41:01'),
(29, 'view_notifications', '11', 'sanctum', '2025-12-06 08:21:13', '2025-12-22 18:47:09'),
(30, 'edit_notifications', '11', 'sanctum', '2025-12-06 08:21:30', '2025-12-22 18:47:34'),
(31, 'create_notifications', '11', 'sanctum', '2025-12-06 08:21:45', '2025-12-22 18:47:46'),
(32, 'delete_notifications', '11', 'sanctum', '2025-12-06 08:22:03', '2025-12-22 18:48:01'),
(33, 'create_role_permissions', '7', 'sanctum', '2025-12-06 08:41:56', '2025-12-06 08:41:56'),
(34, 'edit_role_permissions', '7', 'sanctum', '2025-12-06 08:42:29', '2025-12-06 08:42:29'),
(35, 'delete_role_permissions', '7', 'sanctum', '2025-12-06 08:42:42', '2025-12-06 08:42:42'),
(36, 'create_roles', '1', 'sanctum', '2025-12-06 08:43:51', '2025-12-06 08:43:51'),
(37, 'edit_roles', '1', 'sanctum', '2025-12-06 08:44:05', '2025-12-06 08:44:05'),
(38, 'delete_roles', '1', 'sanctum', '2025-12-06 08:44:19', '2025-12-06 08:44:19'),
(39, 'edit_users', '4', 'sanctum', '2025-12-06 19:30:40', '2025-12-06 19:30:40'),
(40, 'delete_users', '4', 'sanctum', '2025-12-06 19:30:57', '2025-12-06 19:30:57'),
(41, 'create_blog_posts', '13', 'sanctum', '2025-12-31 22:09:34', '2025-12-31 22:09:34'),
(42, 'edit_blog_posts', '13', 'sanctum', '2025-12-31 22:10:07', '2025-12-31 22:10:07'),
(43, 'view_blog_posts', '13', 'sanctum', '2025-12-31 22:10:22', '2025-12-31 22:10:22'),
(44, 'delete_blog_posts', '13', 'sanctum', '2025-12-31 22:10:37', '2025-12-31 22:10:37'),
(45, 'create_blog_categories', '14', 'sanctum', '2025-12-31 22:10:56', '2025-12-31 22:10:56'),
(46, 'edit_blog_categories', '14', 'sanctum', '2025-12-31 22:11:21', '2025-12-31 22:11:21'),
(47, 'view_blog_categories', '14', 'sanctum', '2025-12-31 22:11:43', '2025-12-31 22:11:43'),
(48, 'delete_blog_categories', '14', 'sanctum', '2025-12-31 22:11:58', '2025-12-31 22:11:58'),
(49, 'create_blog_tags', '15', 'sanctum', '2025-12-31 22:14:26', '2025-12-31 22:14:26'),
(50, 'edit_blog_tags', '15', 'sanctum', '2025-12-31 22:14:42', '2025-12-31 22:14:42'),
(51, 'view_blog_tags', '15', 'sanctum', '2025-12-31 22:15:04', '2025-12-31 22:15:04'),
(52, 'delete_blog_tags', '15', 'sanctum', '2025-12-31 22:15:15', '2025-12-31 22:15:15'),
(53, 'create_blog_comments', '16', 'sanctum', '2026-01-03 21:56:43', '2026-01-03 21:56:43'),
(54, 'edit_blog_comments', '16', 'sanctum', '2026-01-03 21:56:54', '2026-01-03 21:56:54'),
(55, 'view_blog_comments', '16', 'sanctum', '2026-01-03 21:57:06', '2026-01-03 21:57:06'),
(56, 'delete_blog_comments', '16', 'sanctum', '2026-01-03 21:57:24', '2026-01-03 21:57:24'),
(57, 'create_pages', '17', 'sanctum', '2026-01-05 14:50:44', '2026-01-05 14:50:44'),
(58, 'edit_pages', '17', 'sanctum', '2026-01-05 14:50:54', '2026-01-05 14:50:54'),
(59, 'view_pages', '17', 'sanctum', '2026-01-05 14:51:10', '2026-01-05 14:51:10'),
(60, 'delete_pages', '17', 'sanctum', '2026-01-05 14:51:21', '2026-01-05 14:51:21'),
(61, 'create_media', '18', 'sanctum', '2026-01-05 14:52:28', '2026-01-05 14:52:28'),
(62, 'view_media', '18', 'sanctum', '2026-01-05 14:52:37', '2026-01-05 14:52:37'),
(63, 'delete_media', '18', 'sanctum', '2026-01-05 14:52:51', '2026-01-05 14:52:51'),
(64, 'create_settings', '19', 'sanctum', '2026-01-05 15:12:51', '2026-01-05 15:12:51'),
(65, 'edit_settings', '19', 'sanctum', '2026-01-05 15:13:04', '2026-01-05 15:13:04'),
(66, 'view_settings', '19', 'sanctum', '2026-01-05 15:13:13', '2026-01-05 15:13:13'),
(67, 'delete_settings', '19', 'sanctum', '2026-01-05 15:13:32', '2026-01-05 15:13:32'),
(68, 'create_bids', '22', 'sanctum', '2026-01-12 23:41:02', '2026-01-12 23:41:02'),
(69, 'edit_bids', '22', 'sanctum', '2026-01-12 23:41:19', '2026-01-12 23:41:19'),
(70, 'view_bids', '22', 'sanctum', '2026-01-12 23:41:38', '2026-01-12 23:41:38'),
(71, 'delete_bids', '22', 'sanctum', '2026-01-12 23:41:50', '2026-01-12 23:41:50'),
(72, 'create_jobs', '20', 'sanctum', '2026-01-12 23:42:10', '2026-01-12 23:42:10'),
(73, 'edit_jobs', '20', 'sanctum', '2026-01-12 23:42:20', '2026-01-12 23:42:20'),
(74, 'view_jobs', '20', 'sanctum', '2026-01-12 23:42:31', '2026-01-12 23:42:31'),
(75, 'delete_jobs', '20', 'sanctum', '2026-01-12 23:42:46', '2026-01-12 23:42:46'),
(76, 'create_categories', '21', 'sanctum', '2026-01-12 23:43:15', '2026-01-12 23:43:15'),
(77, 'edit_categories', '21', 'sanctum', '2026-01-12 23:44:50', '2026-01-12 23:44:50'),
(78, 'view_categories', '21', 'sanctum', '2026-01-12 23:45:02', '2026-01-12 23:45:02'),
(79, 'delete_categories', '21', 'sanctum', '2026-01-12 23:45:13', '2026-01-12 23:45:13');

-- --------------------------------------------------------

--
-- Table structure for table `permission_groups`
--

CREATE TABLE `permission_groups` (
  `id` int(11) NOT NULL,
  `user_id` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `status` int(11) NOT NULL DEFAULT 1,
  `icon` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `permission_groups`
--

INSERT INTO `permission_groups` (`id`, `user_id`, `name`, `slug`, `created_at`, `updated_at`, `status`, `icon`) VALUES
(1, '4', 'Roles', 'roles', '2025-12-05 20:18:29', '2025-12-05 21:25:40', 1, 'fas fa-lock'),
(2, '4', 'Permissions', 'permissions', '2025-12-05 21:17:35', '2025-12-05 21:25:02', 1, 'fas fa-user-lock'),
(4, '4', 'Users', 'users', '2025-12-05 21:28:00', '2025-12-05 21:30:49', 1, 'fas fa-users'),
(5, '4', 'General', 'general', '2025-12-05 21:31:10', '2026-01-05 15:12:00', 1, 'fas fa-cog'),
(6, '4', 'Dashboard', 'dashboard', '2025-12-05 21:33:16', '2025-12-06 05:40:02', 1, 'fas fa-dashboard'),
(7, '4', 'Role Permissions', 'role-permissions', '2025-12-05 21:36:10', '2025-12-06 08:40:25', 1, 'fas fa-user-shield'),
(8, '4', 'Tasks', 'tasks', '2025-12-05 21:42:11', '2025-12-23 05:24:17', 1, 'fas fa-list-check'),
(9, '4', 'Projects', 'projects', '2025-12-05 21:42:28', '2025-12-23 05:22:54', 1, 'fas fa-diagram-project'),
(10, '4', 'Permission Groups', 'permission-groups', '2025-12-05 22:39:39', '2025-12-06 05:00:40', 1, 'fa-solid fa-rectangle-list'),
(11, '4', 'Notifications', 'notifications', '2025-12-06 06:50:31', '2025-12-22 18:46:46', 1, 'fa-solid fa-bell'),
(12, '4', 'Task Comments', 'task-comments', '2025-12-06 08:16:26', '2025-12-23 05:25:04', 1, 'fa-regular fa-comment-dots'),
(13, '10', 'Blog Posts', 'blog-posts', '2025-12-31 22:07:38', '2025-12-31 22:07:38', 1, 'fas fa-globe'),
(14, '10', 'Blog Categories', 'blog-categories', '2025-12-31 22:08:06', '2025-12-31 22:08:06', 1, 'fas fa-list'),
(15, '10', 'Blog Tags', 'blog-tags', '2025-12-31 22:08:31', '2025-12-31 22:08:31', 1, 'fas fa-plus'),
(16, '10', 'Blog Comments', 'blog-comments', '2026-01-03 21:56:09', '2026-01-03 21:56:09', 1, 'fas fa-comment'),
(17, '10', 'Pages', 'pages', '2026-01-05 14:50:18', '2026-01-05 14:50:18', 1, 'fas fa-plus'),
(18, '10', 'Media', 'media', '2026-01-05 14:52:10', '2026-01-05 14:52:10', 1, 'fas fa-image'),
(19, '10', 'Settings', 'settings', '2026-01-05 15:12:22', '2026-01-05 15:12:22', 1, 'fas fa-cog'),
(20, '10', 'Jobs', 'jobs', '2026-01-12 23:39:20', '2026-01-12 23:39:20', 1, 'fas fa-briefcase'),
(21, '10', 'Categories', 'categories', '2026-01-12 23:39:38', '2026-01-12 23:39:38', 1, 'fas fa-list'),
(22, '10', 'Bids', 'bids', '2026-01-12 23:40:29', '2026-01-12 23:40:29', 1, 'fas fa-handshake');

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` text NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(1, 'App\\Models\\User', 1, 'api-token', 'a2496df84b48a08e13ed04fb559d3f1f27d0565e57f079b979f760afb4d464ce', '[\"*\"]', NULL, NULL, '2025-10-24 09:47:24', '2025-10-24 09:47:24'),
(2, 'App\\Models\\User', 2, 'api-token', '426465da73ccb50e849d08cffece8c1cb25e17709d1685177af5632a7ba141cd', '[\"*\"]', NULL, NULL, '2025-10-24 09:49:02', '2025-10-24 09:49:02'),
(3, 'App\\Models\\User', 3, 'api-token', '7a597c0a68988abbd26df638fa6ee028f2b6b367f8a2b0388555862d95305c0a', '[\"*\"]', NULL, NULL, '2025-10-24 10:03:59', '2025-10-24 10:03:59'),
(6, 'App\\Models\\User', 3, 'api-token', '1cb58d75abaacecee39f25c52f33cc1e9a5a14dc95ebff16e0292f164b977794', '[\"*\"]', NULL, NULL, '2025-11-23 08:15:08', '2025-11-23 08:15:08'),
(7, 'App\\Models\\User', 3, 'api-token', 'e663ddf9a1b47e51804edc47d56189816f86b9a612654d9e79d943fd9f44028b', '[\"*\"]', NULL, NULL, '2025-11-23 08:15:11', '2025-11-23 08:15:11'),
(8, 'App\\Models\\User', 3, 'api-token', '59fd6e90cb5b80072dae58dfea9d95ede2da08d603c085275c68a02ac8014a2a', '[\"*\"]', '2025-11-23 08:25:36', NULL, '2025-11-23 08:15:40', '2025-11-23 08:25:36'),
(26, 'App\\Models\\User', 6, 'api-token', '06e11a854fcbe75e1f902362fba2962a4fd66956efae9851207e57da1b86b5c8', '[\"*\"]', '2025-11-23 14:55:26', NULL, '2025-11-23 11:52:55', '2025-11-23 14:55:26'),
(27, 'App\\Models\\User', 6, 'api-token', '2dc9397a0e5784b750420abd37630277a7412ac862a92efb33a55da2ec05835f', '[\"*\"]', NULL, NULL, '2025-11-23 15:45:34', '2025-11-23 15:45:34'),
(28, 'App\\Models\\User', 6, 'api-token', 'c8858d813aa30f0fe67cfd31aa2d9e08aa085e620f6f5088a19ff0d04e26d979', '[\"*\"]', '2025-11-23 15:46:17', NULL, '2025-11-23 15:46:04', '2025-11-23 15:46:17'),
(30, 'App\\Models\\User', 6, 'api-token', '8dbddc36bda5604f8bb130cace4c64fab7102279e63f51476fe9c8c9f6d3a94d', '[\"*\"]', NULL, NULL, '2025-11-23 19:46:47', '2025-11-23 19:46:47'),
(31, 'App\\Models\\User', 6, 'api-token', 'd26d7105d856a86b3f5b7c9233b46f72b21e04312eccccd00aa1882bd3d7d346', '[\"*\"]', NULL, NULL, '2025-11-23 19:50:40', '2025-11-23 19:50:40'),
(32, 'App\\Models\\User', 6, 'api-token', 'b4714836cec7ae493238870fc869f155df8b33b7d7059c99b57ca67c84b08d77', '[\"*\"]', NULL, NULL, '2025-11-23 19:51:50', '2025-11-23 19:51:50'),
(33, 'App\\Models\\User', 6, 'api-token', 'd450a061d2112e72be2dc82f9ecfb3b9c02973b4cc92a3e29ed94cd4ec1926bf', '[\"*\"]', NULL, NULL, '2025-11-23 19:54:59', '2025-11-23 19:54:59'),
(42, 'App\\Models\\User', 4, 'api-token', '86a0c584a7a58edc43daeb365d029a132797dcfc698d365f07300040524ac4d7', '[\"*\"]', '2025-11-24 11:55:16', NULL, '2025-11-23 21:09:15', '2025-11-24 11:55:16'),
(43, 'App\\Models\\User', 4, 'api-token', 'e91751b5e0e004a20227c0b44a1644f9d3fe79bbcd42f8e0f80fcc0f86262201', '[\"*\"]', '2025-11-25 13:49:43', NULL, '2025-11-24 11:55:38', '2025-11-25 13:49:43'),
(44, 'App\\Models\\User', 4, 'api-token', 'a8e7653bb61407398e350258ab6a9aa649d8b13635cd413893178ca2c0d7c851', '[\"*\"]', '2025-11-24 12:28:31', NULL, '2025-11-24 12:04:33', '2025-11-24 12:28:31'),
(46, 'App\\Models\\User', 4, 'api-token', '5f10f5460f2f72d07861a784ce0cef8848a40a4aaf38a11d2f97549a6ca79b19', '[\"*\"]', '2025-11-28 10:44:50', NULL, '2025-11-28 07:56:24', '2025-11-28 10:44:50'),
(47, 'App\\Models\\User', 10, 'api-token', 'ea3961f6465987dea80dfbbfac09da7cd875593876cae8952f097cd65985c9ca', '[\"*\"]', '2025-11-28 13:12:14', NULL, '2025-11-28 10:30:02', '2025-11-28 13:12:14'),
(53, 'App\\Models\\User', 4, 'api-token', '16d9b897e36600ec739e7fe8155420689b9f6a3dcb3dc9eb162c6ec665cd46f0', '[\"*\"]', '2025-12-06 15:34:06', NULL, '2025-12-06 14:09:27', '2025-12-06 15:34:06'),
(68, 'App\\Models\\User', 13, 'api-token', '20e2c28f519e500f82987139c221c58d49d2ee0a811a9bb92e09126f74331d18', '[\"*\"]', '2025-12-07 03:28:12', NULL, '2025-12-06 21:12:24', '2025-12-07 03:28:12'),
(73, 'App\\Models\\User', 4, 'api-token', 'fac0c4a0890540dc347e55e7d8d3015531cbe8b4fcba285d28eccb14bca87ffb', '[\"*\"]', '2025-12-08 16:54:47', NULL, '2025-12-08 15:31:03', '2025-12-08 16:54:47'),
(74, 'App\\Models\\User', 4, 'api-token', '5c1334508c9940f97cb517d29b4fb9719668ca5babc60f76c29096d1ede7917f', '[\"*\"]', '2025-12-09 21:09:53', NULL, '2025-12-09 12:20:51', '2025-12-09 21:09:53'),
(75, 'App\\Models\\User', 10, 'api-token', '51c7110b2bb33114a226b5a0baebe7232230ff43165d1a488f3f511d5c13855e', '[\"*\"]', '2025-12-25 18:26:20', NULL, '2025-12-22 15:26:38', '2025-12-25 18:26:20'),
(76, 'App\\Models\\User', 10, 'api-token', '801b6edd5fac64577ccb3d3b26557e8f6c6d815f913b4f788ce2ba51d87d2344', '[\"*\"]', '2025-12-25 19:20:29', NULL, '2025-12-25 18:26:52', '2025-12-25 19:20:29'),
(77, 'App\\Models\\User', 10, 'api-token', '2634460adb1c2ebe823c96c3fc09ec0dd0f9bbf92a878b096ec16739dad753e8', '[\"*\"]', '2025-12-29 08:11:14', NULL, '2025-12-25 18:54:51', '2025-12-29 08:11:14'),
(79, 'App\\Models\\User', 10, 'api-token', '1cf10b5474db14812427fb7a6f6a2f392a4b344731c9022a25dba192981e261b', '[\"*\"]', '2025-12-27 07:03:28', NULL, '2025-12-27 06:47:02', '2025-12-27 07:03:28'),
(80, 'App\\Models\\User', 10, 'api-token', 'cf43162a264cacb3850fb931d5300fe770f2f6e1e1c0c66a58894996066a6ea1', '[\"*\"]', '2026-01-02 12:34:25', NULL, '2025-12-28 18:57:54', '2026-01-02 12:34:25'),
(82, 'App\\Models\\User', 10, 'api-token', 'fe52b8a357941c2d684995a3f24aefc3dd03a462cf93e6193d096b7b70e4db8c', '[\"*\"]', '2025-12-30 23:03:26', NULL, '2025-12-30 21:45:23', '2025-12-30 23:03:26'),
(83, 'App\\Models\\User', 10, 'api-token', 'a3c839b27c925cf564169b3ca781611a362ce55a938f7b6937185a84070c7c22', '[\"*\"]', '2026-01-06 23:34:06', NULL, '2026-01-02 21:04:59', '2026-01-06 23:34:06'),
(85, 'App\\Models\\User', 10, 'api-token', '273c1da2f9ae845e20bb20361c8d72da90f52cfb7d95819b8a95f0159e4a48fe', '[\"*\"]', '2026-01-12 20:42:23', NULL, '2026-01-03 10:06:26', '2026-01-12 20:42:23'),
(86, 'App\\Models\\User', 10, 'api-token', '700917b292f52eb887ded975fe52c906a3106f576e66da4d4d4ef8db90ee2e6e', '[\"*\"]', '2026-01-07 11:29:28', NULL, '2026-01-06 09:34:41', '2026-01-07 11:29:28'),
(88, 'App\\Models\\User', 10, 'api-token', '99bbae07a80f06cba4ef9dbb6918326f6f147765146e8aeb666cb76fc70d16fc', '[\"*\"]', '2026-01-12 23:02:59', NULL, '2026-01-12 23:01:41', '2026-01-12 23:02:59'),
(91, 'App\\Models\\User', 10, 'api-token', '198d89783f33009ec8df43fae5243e5a1accd33235eb252987f29ace87686b70', '[\"*\"]', '2026-01-13 00:36:26', NULL, '2026-01-13 00:29:09', '2026-01-13 00:36:26'),
(98, 'App\\Models\\User', 10, 'api-token', '09e04dc5a62ac8ae8520db3eea4726556d1fe80b5a04ee69ebc263c7eb811333', '[\"*\"]', '2026-01-14 15:01:02', NULL, '2026-01-14 09:47:20', '2026-01-14 15:01:02'),
(100, 'App\\Models\\User', 16, 'api-token', '0e26fdfe0c9183317db6c9a08ac044df505b59e2d466b9638055a21ac350216e', '[\"*\"]', '2026-01-14 10:55:11', NULL, '2026-01-14 09:52:48', '2026-01-14 10:55:11'),
(104, 'App\\Models\\User', 10, 'api-token', '0b7df3e4ccc20aa67a824621e3ce7957451b7dc527170cebf6a0cab522ced2e8', '[\"*\"]', '2026-01-17 17:03:45', NULL, '2026-01-15 18:23:04', '2026-01-17 17:03:45'),
(106, 'App\\Models\\User', 19, 'api-token', 'abd2dfb693bbf8d772888df7ecfa02fa2728818d1be1eaa78252b5016beca689', '[\"*\"]', '2026-01-16 11:28:10', NULL, '2026-01-15 22:20:23', '2026-01-16 11:28:10'),
(108, 'App\\Models\\User', 10, 'api-token', '61665c1ad9e850f94e043e4f93bee7fa127bf2ec32e33b9a8c1131e6edde4568', '[\"*\"]', '2026-01-17 20:30:35', NULL, '2026-01-17 08:25:46', '2026-01-17 20:30:35'),
(109, 'App\\Models\\User', 10, 'api-token', 'c58cec5d5a6b2cb61c3a67af99a336a16d4e3fe7220269d3479085016294999c', '[\"*\"]', '2026-01-18 17:28:46', NULL, '2026-01-17 20:34:47', '2026-01-18 17:28:46');

-- --------------------------------------------------------

--
-- Table structure for table `projects`
--

CREATE TABLE `projects` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `projects`
--

INSERT INTO `projects` (`id`, `name`, `slug`, `description`, `start_date`, `end_date`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 'Corporate Website Redesign for a Mid-Sized Law Firm', 'corporate-website-redesign-for-a-mid-sized-law-firm', 'A complete overhaul of an outdated website for a law firm specializing in corporate and family law. The goal is to create a modern, professional, and accessible site that improves user experience, strengthens brand credibility, showcases attorney profiles and practice areas, and enhances lead generation through clear calls-to-action and contact forms.', '2026-01-05', '2026-01-26', 10, '2025-12-25 21:32:57', '2025-12-30 21:47:28'),
(2, 'E-Commerce Platform for a Fashion Retail Brand', 'e-commerce-platform-for-a-fashion-retail-brand', 'Development of a robust online store for an emerging fashion brand selling clothing and accessories. The platform will support product catalogs, secure checkout, inventory management, and integrations to drive sales while providing a seamless and visually appealing shopping experience.', '2026-01-27', '2026-02-27', 10, '2025-12-26 12:34:27', '2025-12-30 21:47:21'),
(3, 'Custom Web Application for a Fitness Coaching Business', 'custom-web-application-for-a-fitness-coaching-business', 'A bespoke web app enabling fitness coaches to manage clients, deliver personalized training programs, track progress, schedule sessions, and handle payments. The app includes client and coach dashboards for an efficient and engaging coaching experience.', '2026-03-02', '2026-03-30', 10, '2025-12-26 16:45:28', '2025-12-30 21:47:12'),
(4, 'SaaS Landing Page + Marketing Site for a Startup', 'saas-landing-page-marketing-site-for-a-startup', 'High-converting marketing website and landing pages for a new SaaS product aimed at acquiring sign-ups and building brand awareness. Focus on clear messaging, social proof, and optimized conversion paths to drive free trials or demo requests.', '2026-04-01', '2026-04-30', 10, '2025-12-26 16:46:13', '2025-12-30 21:46:59'),
(5, 'Internal Dashboard & Reporting Tool for a Logistics Company', 'internal-dashboard-reporting-tool-for-a-logistics-company', 'Secure internal web-based dashboard that aggregates data from multiple sources to provide real-time visibility into logistics operations, including shipment tracking, fleet performance, and customizable reports for better decision-making.', '2026-05-04', '2026-05-29', 10, '2025-12-26 16:47:21', '2025-12-30 21:46:20');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `job_id` bigint(20) UNSIGNED NOT NULL,
  `reviewer_id` bigint(20) UNSIGNED NOT NULL,
  `reviewed_id` bigint(20) UNSIGNED NOT NULL,
  `rating` int(11) NOT NULL,
  `comment` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `guard_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`, `guard_name`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'sanctum', '2025-11-23 19:30:14', '2025-11-24 09:38:00'),
(2, 'manager', 'sanctum', '2025-11-23 19:30:16', '2025-12-25 19:16:39'),
(4, 'employee', 'sanctum', '2025-11-24 09:28:51', '2025-11-24 09:29:09'),
(7, 'superadmin', 'sanctum', '2025-11-24 14:07:09', '2025-11-24 14:07:09'),
(9, 'employer', 'sanctum', '2026-01-12 23:36:18', '2026-01-12 23:36:18'),
(10, 'customer', 'sanctum', '2026-01-12 23:36:30', '2026-01-12 23:36:30');

-- --------------------------------------------------------

--
-- Table structure for table `role_has_permissions`
--

CREATE TABLE `role_has_permissions` (
  `permission_id` bigint(20) UNSIGNED NOT NULL,
  `role_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `role_has_permissions`
--

INSERT INTO `role_has_permissions` (`permission_id`, `role_id`) VALUES
(1, 1),
(1, 2),
(1, 4),
(1, 7),
(1, 9),
(1, 10),
(2, 1),
(2, 2),
(2, 4),
(2, 7),
(2, 9),
(2, 10),
(3, 1),
(3, 2),
(3, 4),
(3, 7),
(4, 1),
(4, 2),
(4, 4),
(4, 7),
(4, 9),
(4, 10),
(5, 1),
(5, 2),
(5, 7),
(6, 1),
(6, 7),
(7, 1),
(7, 2),
(7, 4),
(7, 7),
(9, 1),
(9, 7),
(10, 1),
(10, 7),
(11, 1),
(11, 2),
(11, 4),
(11, 7),
(12, 1),
(12, 7),
(13, 1),
(13, 2),
(13, 4),
(13, 7),
(14, 1),
(14, 2),
(14, 4),
(14, 7),
(15, 1),
(15, 2),
(15, 7),
(16, 1),
(16, 7),
(17, 1),
(17, 7),
(18, 1),
(18, 7),
(19, 1),
(19, 7),
(20, 1),
(20, 7),
(21, 1),
(21, 2),
(21, 4),
(21, 7),
(22, 1),
(22, 2),
(22, 4),
(22, 7),
(23, 1),
(23, 2),
(23, 7),
(24, 1),
(24, 2),
(24, 7),
(25, 1),
(25, 2),
(25, 4),
(25, 7),
(26, 1),
(26, 2),
(26, 4),
(26, 7),
(27, 1),
(27, 2),
(27, 4),
(27, 7),
(28, 1),
(28, 2),
(28, 7),
(29, 1),
(29, 7),
(30, 1),
(30, 7),
(31, 1),
(31, 7),
(32, 1),
(32, 7),
(33, 1),
(33, 7),
(34, 1),
(34, 7),
(35, 1),
(35, 7),
(36, 1),
(36, 7),
(37, 1),
(37, 7),
(38, 1),
(38, 7),
(39, 1),
(39, 2),
(39, 7),
(40, 1),
(40, 2),
(40, 7),
(41, 1),
(41, 2),
(41, 4),
(41, 7),
(42, 1),
(42, 2),
(42, 4),
(42, 7),
(43, 1),
(43, 2),
(43, 4),
(43, 7),
(44, 1),
(44, 7),
(45, 1),
(45, 2),
(45, 4),
(45, 7),
(46, 1),
(46, 2),
(46, 4),
(46, 7),
(47, 1),
(47, 2),
(47, 4),
(47, 7),
(48, 1),
(48, 7),
(49, 1),
(49, 2),
(49, 4),
(49, 7),
(50, 1),
(50, 2),
(50, 4),
(50, 7),
(51, 1),
(51, 2),
(51, 4),
(51, 7),
(52, 1),
(52, 7),
(53, 1),
(53, 2),
(53, 4),
(53, 7),
(54, 1),
(54, 2),
(54, 4),
(54, 7),
(55, 1),
(55, 2),
(55, 4),
(55, 7),
(56, 1),
(56, 7),
(57, 1),
(57, 2),
(57, 4),
(57, 7),
(58, 1),
(58, 2),
(58, 4),
(58, 7),
(59, 1),
(59, 2),
(59, 4),
(59, 7),
(60, 1),
(60, 7),
(61, 1),
(61, 2),
(61, 4),
(61, 7),
(62, 1),
(62, 2),
(62, 4),
(62, 7),
(63, 1),
(63, 7),
(64, 1),
(64, 4),
(64, 7),
(65, 1),
(65, 2),
(65, 4),
(65, 7),
(66, 1),
(66, 2),
(66, 4),
(66, 7),
(67, 1),
(67, 7),
(68, 1),
(68, 2),
(68, 4),
(68, 7),
(68, 9),
(68, 10),
(69, 1),
(69, 2),
(69, 4),
(69, 7),
(69, 9),
(70, 1),
(70, 2),
(70, 4),
(70, 7),
(70, 9),
(70, 10),
(71, 1),
(71, 7),
(72, 1),
(72, 7),
(72, 9),
(73, 1),
(73, 7),
(73, 9),
(74, 1),
(74, 7),
(74, 9),
(75, 1),
(75, 7),
(76, 1),
(76, 7),
(77, 1),
(77, 7),
(78, 1),
(78, 7),
(79, 1),
(79, 7);

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('jPY5YBXI5QOjpT2GagRqVBUB1C7V33LgaEuYNOPS', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoianBOMDZodGw1ZVFPWDdrakE0akl0YmtSSUJaVDZpdk1qR25XaTB6ViI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1761292755),
('KtULJF0bBruRSBhKWEFfYXOol5ErGyguYZSuqgjy', NULL, '::1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiVUZqTzQ4VXJGMm1CTzUzSHA2V1ZRaTBPc093UWxnSmkxcUZRcnJwZCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MzI6Imh0dHA6Ly9sb2NhbGhvc3QvU2lhc2FBUEkvcHVibGljIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1761258716),
('LQ3y8cDknONRWu5Ti5KYhuJoGX16J68LadxUWMqm', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiT09WWVgwZ0ZUVms0NW1nbkdRZ2R4clRhYmR5UjlsdUxnSHc3THFPWCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1761258741);

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `site_name` varchar(255) NOT NULL DEFAULT 'My Website',
  `site_tagline` varchar(255) DEFAULT NULL,
  `site_logo` varchar(255) DEFAULT NULL,
  `site_favicon` varchar(255) DEFAULT NULL,
  `site_description` text DEFAULT NULL,
  `admin_email` varchar(255) DEFAULT NULL,
  `social_links` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`social_links`)),
  `custom_fields` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`custom_fields`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `settings`
--

INSERT INTO `settings` (`id`, `site_name`, `site_tagline`, `site_logo`, `site_favicon`, `site_description`, `admin_email`, `social_links`, `custom_fields`, `created_at`, `updated_at`) VALUES
(1, 'JobApp', 'Full stack', 'gOb8BpU92gNpjSQqn2XCsIF33eVn6q0RQPJzvxCU.png', 'B3whRh3rHQEYjFwfgP01zgmN2Q08IDCWhLYowC7p.png', 'The #1 all-in-one platform trusted by over 5,000 teams worldwide. From small startups to large enterprises — we help teams plan, execute, and deliver projects successfully.', 'info@siteapp.com', '{\"facebook\":\"https:\\/\\/facebook.com\\/siteapp\",\"twitter\":\"https:\\/\\/x.com\\/siteapp\",\"instagram\":\"https:\\/\\/instagram.com\\/siteapp\",\"linkedin\":\"https:\\/\\/linkedin.com\\/siteapp\"}', NULL, '2026-01-05 12:28:14', '2026-01-17 10:14:17');

-- --------------------------------------------------------

--
-- Table structure for table `skills`
--

CREATE TABLE `skills` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `skill_user`
--

CREATE TABLE `skill_user` (
  `skill_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `station`
--

CREATE TABLE `station` (
  `id` int(11) NOT NULL,
  `subcounty_id` int(11) NOT NULL,
  `constituency_name` varchar(50) CHARACTER SET latin1 COLLATE latin1_swedish_ci NOT NULL,
  `ward` varchar(50) CHARACTER SET latin1 COLLATE latin1_swedish_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `station`
--

INSERT INTO `station` (`id`, `subcounty_id`, `constituency_name`, `ward`) VALUES
(1, 1, 'changamwe', 'port reitz'),
(2, 1, 'changamwe', 'kipevu'),
(3, 1, 'changamwe', 'airport'),
(4, 1, 'changamwe', 'changamwe'),
(5, 1, 'changamwe', 'chaani'),
(6, 2, 'jomvu', 'jomvu kuu'),
(7, 2, 'jomvu', 'miritini'),
(8, 2, 'jomvu', 'mikindani'),
(9, 3, 'kisauni', 'mjambere'),
(10, 3, 'kisauni', 'junda'),
(11, 3, 'kisauni', 'bamburi'),
(12, 3, 'kisauni', 'mwakirunge'),
(13, 3, 'kisauni', 'mtopanga'),
(14, 3, 'kisauni', 'magogoni'),
(15, 3, 'kisauni', 'shanzu'),
(16, 4, 'nyali', 'frere town'),
(17, 4, 'nyali', 'ziwa la ng\'ombe'),
(18, 4, 'nyali', 'mkomani'),
(19, 4, 'nyali', 'kongowea'),
(20, 4, 'nyali', 'kadzandani'),
(21, 5, 'likoni', 'mtongwe'),
(22, 5, 'likoni', 'shika adabu'),
(23, 5, 'likoni', 'bofu'),
(24, 5, 'likoni', 'likoni'),
(25, 5, 'likoni', 'timbwani'),
(26, 6, 'mvita', 'mji wa kale/makadara'),
(27, 6, 'mvita', 'tudor'),
(28, 6, 'mvita', 'tononoka'),
(29, 6, 'mvita', ''),
(30, 6, 'mvita', 'majengo'),
(31, 7, 'msambweni', 'gombatobongwe'),
(32, 7, 'msambweni', 'ukunda'),
(33, 7, 'msambweni', 'kinondo'),
(34, 7, 'msambweni', 'ramisi'),
(35, 8, 'lungalunga', 'pongwekikoneni'),
(36, 8, 'lungalunga', 'dzombo'),
(37, 8, 'lungalunga', 'mwereni'),
(38, 8, 'lungalunga', 'vanga'),
(39, 9, 'matuga', 'tsimba golini'),
(40, 9, 'matuga', 'waa'),
(41, 9, 'matuga', 'tiwi'),
(42, 9, 'matuga', 'kubo south'),
(43, 9, 'matuga', 'mkongani'),
(44, 10, 'kinango', 'nadavaya'),
(45, 10, 'kinango', 'puma'),
(46, 10, 'kinango', 'kinango'),
(47, 10, 'kinango', 'mackinnon-road'),
(48, 10, 'kinango', 'chengoni/samburu'),
(49, 10, 'kinango', 'mwavumbo'),
(50, 10, 'kinango', 'kasemeni'),
(51, 11, 'kilifi north', 'tezo'),
(52, 11, 'kilifi north', 'sokoni'),
(53, 11, 'kilifi north', 'kibarani'),
(54, 11, 'kilifi north', 'dabaso'),
(55, 11, 'kilifi north', 'matsangoni'),
(56, 11, 'kilifi north', 'watamu'),
(57, 11, 'kilifi north', 'mnarani'),
(58, 12, 'kilifi south', 'junju'),
(59, 12, 'kilifi south', 'mwarakaya'),
(60, 12, 'kilifi south', 'shimo la tewa'),
(61, 12, 'kilifi south', 'chasimba'),
(62, 12, 'kilifi south', 'mtepeni'),
(63, 13, 'kaloleni', 'mariakani'),
(64, 13, 'kaloleni', 'kayafungo'),
(65, 13, 'kaloleni', 'kaloleni'),
(66, 13, 'kaloleni', 'mwanamwinga'),
(67, 14, 'rabai', 'mwawesa'),
(68, 14, 'rabai', 'ruruma'),
(69, 14, 'rabai', 'kambe/ribe'),
(70, 14, 'rabai', 'rabai/kisurutini'),
(71, 15, 'ganze', 'ganze'),
(72, 15, 'ganze', 'bamba'),
(73, 15, 'ganze', 'jaribuni'),
(74, 15, 'ganze', 'sokoke'),
(75, 16, 'malindi', 'jilore'),
(76, 16, 'malindi', 'kakuyuni'),
(77, 16, 'malindi', 'ganda'),
(78, 16, 'malindi', 'malindi town'),
(79, 16, 'malindi', 'shella'),
(80, 17, 'magarini', 'marafa'),
(81, 17, 'magarini', 'magarini'),
(82, 17, 'magarini', 'gongoni'),
(83, 17, 'magarini', 'adu'),
(84, 17, 'magarini', 'garashi'),
(85, 17, 'magarini', 'sabaki'),
(86, 18, 'garsen', 'kipini east'),
(87, 18, 'garsen', 'garsen south'),
(88, 18, 'garsen', 'kipini west'),
(89, 18, 'garsen', 'garsen central'),
(90, 18, 'garsen', 'garsen west'),
(91, 18, 'garsen', 'garsen north'),
(92, 19, 'galole', 'kinakomba'),
(93, 19, 'galole', 'mikinduni'),
(94, 19, 'galole', 'chewani'),
(95, 19, 'galole', 'wayu'),
(96, 20, 'bura', 'chewele'),
(97, 20, 'bura', 'bura'),
(98, 20, 'bura', 'bangale'),
(99, 20, 'bura', 'sala'),
(100, 20, 'bura', 'madogo'),
(101, 21, 'lamu east', 'faza'),
(102, 21, 'lamu east', 'kiunga'),
(103, 21, 'lamu east', 'basuba'),
(104, 22, 'lamu west', 'shella'),
(105, 22, 'lamu west', 'mkomani'),
(106, 22, 'lamu west', 'hindi'),
(107, 22, 'lamu west', 'mkunumbi'),
(108, 22, 'lamu west', 'hongwe'),
(109, 22, 'lamu west', 'witu'),
(110, 22, 'lamu west', 'bahari'),
(111, 23, 'taveta', 'chala'),
(112, 23, 'taveta', 'mahoo'),
(113, 23, 'taveta', 'bomeni'),
(114, 23, 'taveta', 'mboghoni'),
(115, 23, 'taveta', 'mata'),
(116, 24, 'wundanyi', 'wundanyi/mbale'),
(117, 24, 'wundanyi', 'werugha'),
(118, 24, 'wundanyi', 'wumingu/kishushe'),
(119, 24, 'wundanyi', 'mwanda/mgange'),
(120, 25, 'mwatate', 'rong\'e'),
(121, 25, 'mwatate', 'mwatate'),
(122, 25, 'mwatate', 'bura'),
(123, 25, 'mwatate', 'chawia'),
(124, 25, 'mwatate', 'wusi/kishamba'),
(125, 26, 'voi', 'mbololo'),
(126, 26, 'voi', 'sagalla'),
(127, 26, 'voi', 'kaloleni'),
(128, 26, 'voi', 'marungu'),
(129, 26, 'voi', 'kasigau'),
(130, 26, 'voi', 'ngolia'),
(131, 27, 'garissa township', 'waberi'),
(132, 27, 'garissa township', 'galbet'),
(133, 27, 'garissa township', 'township'),
(134, 27, 'garissa township', 'iftin'),
(135, 28, 'balambala', 'balambala'),
(136, 28, 'balambala', 'danyere'),
(137, 28, 'balambala', 'jara jara'),
(138, 28, 'balambala', 'saka'),
(139, 28, 'balambala', 'sankuri'),
(140, 29, 'lagdera', 'modogashe'),
(141, 29, 'lagdera', 'benane'),
(142, 29, 'lagdera', 'goreale'),
(143, 29, 'lagdera', 'maalimin'),
(144, 29, 'lagdera', 'sabena'),
(145, 29, 'lagdera', 'baraki'),
(146, 30, 'dadaab', 'dertu'),
(147, 30, 'dadaab', 'dadaab'),
(148, 30, 'dadaab', 'labasigale'),
(149, 30, 'dadaab', 'damajale'),
(150, 30, 'dadaab', 'liboi'),
(151, 30, 'dadaab', 'abakaile'),
(152, 31, 'fafi', 'bura'),
(153, 31, 'fafi', 'dekaharia'),
(154, 31, 'fafi', 'jarajila'),
(155, 31, 'fafi', 'fafi'),
(156, 31, 'fafi', 'nanighi'),
(157, 32, 'ijara', 'hulugho'),
(158, 32, 'ijara', 'sangailu'),
(159, 32, 'ijara', 'ijara'),
(160, 32, 'ijara', 'masalani'),
(161, 33, 'wajir north', 'gurar'),
(162, 33, 'wajir north', 'bute'),
(163, 33, 'wajir north', 'korondile'),
(164, 33, 'wajir north', 'malkagufu'),
(165, 33, 'wajir north', 'batalu'),
(166, 33, 'wajir north', 'danaba'),
(167, 33, 'wajir north', 'godoma'),
(168, 34, 'wajir east', 'wagberi'),
(169, 34, 'wajir east', 'township'),
(170, 34, 'wajir east', 'barwago'),
(171, 34, 'wajir east', 'khorof/harar'),
(172, 35, 'tarbaj', 'elben'),
(173, 35, 'tarbaj', 'sarman'),
(174, 35, 'tarbaj', 'tarbaj'),
(175, 35, 'tarbaj', 'wargadud'),
(176, 36, 'wajir west', 'arbajahan'),
(177, 36, 'wajir west', 'hadado/athibohol'),
(178, 36, 'wajir west', 'ademasajide'),
(179, 36, 'wajir west', 'wagalla/ganyure'),
(180, 37, 'eldas', 'eldas'),
(181, 37, 'eldas', 'della'),
(182, 37, 'eldas', 'lakoley south/basir'),
(183, 37, 'eldas', 'elnur/tula tula'),
(184, 38, 'wajir south', 'benane'),
(185, 38, 'wajir south', 'burder'),
(186, 38, 'wajir south', 'dadaja bulla'),
(187, 38, 'wajir south', 'habasswein'),
(188, 38, 'wajir south', 'lagboghol south'),
(189, 38, 'wajir south', 'ibrahim ure'),
(190, 38, 'wajir south', 'diif'),
(191, 39, 'mandera west', 'takaba south'),
(192, 39, 'mandera west', 'takaba'),
(193, 39, 'mandera west', 'lag sure'),
(194, 39, 'mandera west', 'dandu'),
(195, 39, 'mandera west', 'gither'),
(196, 40, 'banissa', 'banissa'),
(197, 40, 'banissa', 'derkhale'),
(198, 40, 'banissa', 'guba'),
(199, 40, 'banissa', 'malkamari'),
(200, 40, 'banissa', 'kiliwehiri'),
(201, 41, 'mandera north', 'ashabito'),
(202, 41, 'mandera north', 'guticha'),
(203, 41, 'mandera north', 'morothile'),
(204, 41, 'mandera north', 'rhamu'),
(205, 41, 'mandera north', 'rhamu-dimtu'),
(206, 42, 'mandera south', 'wargudud'),
(207, 42, 'mandera south', 'kutulo'),
(208, 42, 'mandera south', 'elwak south'),
(209, 42, 'mandera south', 'elwak north'),
(210, 42, 'mandera south', 'shimbir fatuma'),
(211, 43, 'mandera east', 'arabia'),
(212, 43, 'mandera east', 'bulla mpya'),
(213, 43, 'mandera east', 'khalalio'),
(214, 43, 'mandera east', 'neboi'),
(215, 43, 'mandera east', 'township'),
(216, 44, 'lafey', 'libehia'),
(217, 44, 'lafey', 'fino'),
(218, 44, 'lafey', 'lafey'),
(219, 44, 'lafey', 'warankara'),
(220, 44, 'lafey', 'alungo gof'),
(221, 45, 'moyale', 'butiye'),
(222, 45, 'moyale', 'sololo'),
(223, 45, 'moyale', 'heilu-manyatta'),
(224, 45, 'moyale', 'golbo'),
(225, 45, 'moyale', 'moyale township'),
(226, 45, 'moyale', 'uran'),
(227, 45, 'moyale', 'obbu'),
(228, 46, 'north horr', 'illeret'),
(229, 46, 'north horr', 'north horr'),
(230, 46, 'north horr', 'dukana'),
(231, 46, 'north horr', 'maikona'),
(232, 46, 'north horr', 'turbi'),
(233, 47, 'saku', 'sagante/jaldesa'),
(234, 47, 'saku', 'karare'),
(235, 47, 'saku', 'marsabit central'),
(236, 48, 'laisamis', 'loiyangalani'),
(237, 48, 'laisamis', 'kargi/south horr'),
(238, 48, 'laisamis', 'korr/ngurunit'),
(239, 48, 'laisamis', 'log logo'),
(240, 48, 'laisamis', 'laisamis'),
(241, 49, 'isiolo north', 'wabera'),
(242, 49, 'isiolo north', 'bulla pesa'),
(243, 49, 'isiolo north', 'chari'),
(244, 49, 'isiolo north', 'cherab'),
(245, 49, 'isiolo north', 'ngare mara'),
(246, 49, 'isiolo north', 'burat'),
(247, 49, 'isiolo north', 'oldonyiro'),
(248, 50, 'isiolo south', 'garbatulla'),
(249, 50, 'isiolo south', 'kinna'),
(250, 50, 'isiolo south', 'sericho'),
(251, 51, 'igembe south', 'maua'),
(252, 51, 'igembe south', 'kiegoi/antubochiu'),
(253, 51, 'igembe south', 'athiru gaiti'),
(254, 51, 'igembe south', 'akachiu'),
(255, 51, 'igembe south', 'kanuni'),
(256, 52, 'igembe central', 'akirang\'ondu'),
(257, 52, 'igembe central', 'athiru ruujine'),
(258, 52, 'igembe central', 'igembe east'),
(259, 52, 'igembe central', 'njia'),
(260, 52, 'igembe central', 'kangeta'),
(261, 53, 'igembe north', 'antuambui'),
(262, 53, 'igembe north', 'ntunene'),
(263, 53, 'igembe north', 'antubetwe kiongo'),
(264, 53, 'igembe north', 'naathu'),
(265, 53, 'igembe north', 'amwathi'),
(266, 54, 'tigania west', 'athwana'),
(267, 54, 'tigania west', 'akithii'),
(268, 54, 'tigania west', 'kianjai'),
(269, 54, 'tigania west', 'nkomo'),
(270, 54, 'tigania west', 'mbeu'),
(271, 55, 'tigania east', 'thangatha'),
(272, 55, 'tigania east', 'mikinduri'),
(273, 55, 'tigania east', 'kiguchwa'),
(274, 55, 'tigania east', 'muthara'),
(275, 55, 'tigania east', 'karama'),
(276, 56, 'north imenti', 'municipality'),
(277, 56, 'north imenti', 'ntima east'),
(278, 56, 'north imenti', 'ntima west'),
(279, 56, 'north imenti', 'nyaki west'),
(280, 56, 'north imenti', 'nyaki east'),
(281, 57, 'buuri', 'timau'),
(282, 57, 'buuri', 'kisima'),
(283, 57, 'buuri', 'kiirua/naari'),
(284, 57, 'buuri', 'ruiri/rwarera'),
(285, 57, 'buuri', 'kibirichia'),
(286, 58, 'central imenti', 'mwanganthia'),
(287, 58, 'central imenti', 'abothuguchi central'),
(288, 58, 'central imenti', 'abothuguchi west'),
(289, 58, 'central imenti', 'kiagu'),
(290, 59, 'south imenti', 'mitunguu'),
(291, 59, 'south imenti', 'igoji east'),
(292, 59, 'south imenti', 'igoji west'),
(293, 59, 'south imenti', 'abogeta east'),
(294, 59, 'south imenti', 'abogeta west'),
(295, 59, 'south imenti', 'nkuene'),
(296, 60, 'maara', 'mitheru'),
(297, 60, 'maara', 'muthambi'),
(298, 60, 'maara', 'mwimbi'),
(299, 60, 'maara', 'ganga'),
(300, 60, 'maara', 'chogoria'),
(301, 61, 'chuka/igambang\'om', 'mariani'),
(302, 61, 'chuka/igambang\'om', 'karingani'),
(303, 61, 'chuka/igambang\'om', 'magumoni'),
(304, 61, 'chuka/igambang\'om', 'mugwe'),
(305, 61, 'chuka/igambang\'om', 'igambang\'ombe'),
(306, 62, 'tharaka', 'gatunga'),
(307, 62, 'tharaka', 'mukothima'),
(308, 62, 'tharaka', 'nkondi'),
(309, 62, 'tharaka', 'chiakariga'),
(310, 62, 'tharaka', 'marimanti'),
(311, 63, 'manyatta', 'ruguru/ngandori'),
(312, 63, 'manyatta', 'kithimu'),
(313, 63, 'manyatta', 'nginda'),
(314, 63, 'manyatta', 'mbeti north'),
(315, 63, 'manyatta', 'kirimari'),
(316, 63, 'manyatta', 'gaturi south'),
(317, 64, 'runyenjes', 'gaturi north'),
(318, 64, 'runyenjes', 'kagaari south'),
(319, 64, 'runyenjes', 'central  ward'),
(320, 64, 'runyenjes', 'kagaari north'),
(321, 64, 'runyenjes', 'kyeni north'),
(322, 64, 'runyenjes', 'kyeni south'),
(323, 65, 'mbeere south', 'mwea'),
(324, 65, 'mbeere south', 'makima'),
(325, 65, 'mbeere south', 'mbeti south'),
(326, 65, 'mbeere south', 'mavuria'),
(327, 65, 'mbeere south', 'kiambere'),
(328, 66, 'mbeere north', 'nthawa'),
(329, 66, 'mbeere north', 'muminji'),
(330, 66, 'mbeere north', 'evurore'),
(331, 67, 'mwingi north', 'ngomeni'),
(332, 67, 'mwingi north', 'kyuso'),
(333, 67, 'mwingi north', 'mumoni'),
(334, 67, 'mwingi north', 'tseikuru'),
(335, 67, 'mwingi north', 'tharaka'),
(336, 68, 'mwingi west', 'kyome/thaana'),
(337, 68, 'mwingi west', 'nguutani'),
(338, 68, 'mwingi west', 'migwani'),
(339, 68, 'mwingi west', 'kiomo/kyethani'),
(340, 69, 'mwingi central', 'central'),
(341, 69, 'mwingi central', 'kivou'),
(342, 69, 'mwingi central', 'nguni'),
(343, 69, 'mwingi central', 'nuu'),
(344, 69, 'mwingi central', 'mui'),
(345, 69, 'mwingi central', 'waita'),
(346, 289, 'kitui west', 'mutonguni'),
(347, 289, 'kitui west', 'kauwi'),
(348, 289, 'kitui west', 'matinyani'),
(349, 289, 'kitui west', 'kwa mutonga/kithumula'),
(350, 70, 'kitui rural', 'kisasi'),
(351, 70, 'kitui rural', 'mbitini'),
(352, 70, 'kitui rural', 'kwavonza/yatta'),
(353, 70, 'kitui rural', 'kanyangi'),
(354, 71, 'kitui central', 'miambani'),
(355, 71, 'kitui central', 'township'),
(356, 71, 'kitui central', 'kyangwithya west'),
(357, 71, 'kitui central', 'mulango'),
(358, 71, 'kitui central', 'kyangwithya east'),
(359, 72, 'kitui east', 'zombe/mwitika'),
(360, 72, 'kitui east', 'chuluni'),
(361, 72, 'kitui east', 'nzambani'),
(362, 72, 'kitui east', 'voo/kyamatu'),
(363, 72, 'kitui east', 'endau/malalani'),
(364, 72, 'kitui east', 'mutito/kaliku'),
(365, 73, 'kitui south', 'ikanga/kyatune'),
(366, 73, 'kitui south', 'mutomo'),
(367, 73, 'kitui south', 'mutha'),
(368, 73, 'kitui south', 'ikutha'),
(369, 73, 'kitui south', 'kanziko'),
(370, 73, 'kitui south', 'athi'),
(371, 74, 'masinga', 'kivaa'),
(372, 74, 'masinga', 'masinga central'),
(373, 74, 'masinga', 'ekalakala'),
(374, 74, 'masinga', 'muthesya'),
(375, 74, 'masinga', 'ndithini'),
(376, 75, 'yatta', 'ndalani'),
(377, 75, 'yatta', 'matuu'),
(378, 75, 'yatta', 'kithimani'),
(379, 75, 'yatta', 'ikombe'),
(380, 75, 'yatta', 'katangi'),
(381, 76, 'kangundo', 'kangundo north'),
(382, 76, 'kangundo', 'kangundo central'),
(383, 76, 'kangundo', 'kangundo east'),
(384, 76, 'kangundo', 'kangundo west'),
(385, 77, 'matungulu', 'tala'),
(386, 77, 'matungulu', 'matungulu north'),
(387, 77, 'matungulu', 'matungulu east'),
(388, 77, 'matungulu', 'matungulu west'),
(389, 77, 'matungulu', 'kyeleni'),
(390, 78, 'kathiani', 'mitaboni'),
(391, 78, 'kathiani', 'kathiani central'),
(392, 78, 'kathiani', 'upper kaewa/iveti'),
(393, 78, 'kathiani', 'lower kaewa/kaani'),
(394, 79, 'mavoko', 'athi river'),
(395, 79, 'mavoko', 'kinanie'),
(396, 79, 'mavoko', 'muthwani'),
(397, 79, 'mavoko', 'syokimau/mulolongo'),
(398, 80, 'machakos town', 'kalama'),
(399, 80, 'machakos town', 'mua'),
(400, 80, 'machakos town', 'mutituni'),
(401, 80, 'machakos town', 'machakos central'),
(402, 80, 'machakos town', 'mumbuni north'),
(403, 80, 'machakos town', 'muvuti/kiima-kimwe'),
(404, 80, 'machakos town', 'kola'),
(405, 81, 'mwala', 'mbiuni'),
(406, 81, 'mwala', 'makutano/ mwala'),
(407, 81, 'mwala', 'masii'),
(408, 81, 'mwala', 'muthetheni'),
(409, 81, 'mwala', 'wamunyu'),
(410, 81, 'mwala', 'kibauni'),
(411, 82, 'mbooni', 'tulimani'),
(412, 82, 'mbooni', 'mbooni'),
(413, 82, 'mbooni', 'kithungo/kitundu'),
(414, 82, 'mbooni', 'kisau/kiteta'),
(415, 82, 'mbooni', 'waia/kako'),
(416, 82, 'mbooni', 'kalawa'),
(417, 83, 'kilome', 'kasikeu'),
(418, 83, 'kilome', 'mukaa'),
(419, 83, 'kilome', 'kiima kiu/kalanzoni'),
(420, 84, 'kaiti', 'ukia'),
(421, 84, 'kaiti', 'kee'),
(422, 84, 'kaiti', 'kilungu'),
(423, 84, 'kaiti', 'ilima'),
(424, 85, 'makueni', 'wote'),
(425, 85, 'makueni', 'muvau/kikuumini'),
(426, 85, 'makueni', 'mavindini'),
(427, 85, 'makueni', 'kitise/kithuki'),
(428, 85, 'makueni', 'kathonzweni'),
(429, 85, 'makueni', 'nzaui/kilili/kalamba'),
(430, 85, 'makueni', 'mbitini'),
(431, 86, 'kibwezi west', 'makindu'),
(432, 86, 'kibwezi west', 'nguumo'),
(433, 86, 'kibwezi west', 'kikumbulyu north'),
(434, 86, 'kibwezi west', 'kikumbulyu south'),
(435, 86, 'kibwezi west', 'nguu/masumba'),
(436, 86, 'kibwezi west', 'emali/mulala'),
(437, 87, 'kibwezi east', 'masongaleni'),
(438, 87, 'kibwezi east', 'mtito andei'),
(439, 87, 'kibwezi east', 'thange'),
(440, 87, 'kibwezi east', 'ivingoni/nzambani'),
(441, 88, 'kinangop', 'engineer'),
(442, 88, 'kinangop', 'gathara'),
(443, 88, 'kinangop', 'north kinangop'),
(444, 88, 'kinangop', 'murungaru'),
(445, 88, 'kinangop', 'njabini\\kiburu'),
(446, 88, 'kinangop', 'nyakio'),
(447, 88, 'kinangop', 'githabai'),
(448, 88, 'kinangop', 'magumu'),
(449, 89, 'kipipiri', 'wanjohi'),
(450, 89, 'kipipiri', 'kipipiri'),
(451, 89, 'kipipiri', 'geta'),
(452, 89, 'kipipiri', 'githioro'),
(453, 90, 'ol kalou', 'karau'),
(454, 90, 'ol kalou', 'kanjuiri ridge'),
(455, 90, 'ol kalou', 'mirangine'),
(456, 90, 'ol kalou', 'kaimbaga'),
(457, 90, 'ol kalou', 'rurii'),
(458, 91, 'ol jorok', 'gathanji'),
(459, 91, 'ol jorok', 'gatimu'),
(460, 91, 'ol jorok', 'weru'),
(461, 91, 'ol jorok', 'charagita'),
(462, 92, 'ndaragwa', 'leshau pondo'),
(463, 92, 'ndaragwa', 'kiriita'),
(464, 92, 'ndaragwa', 'central'),
(465, 92, 'ndaragwa', 'shamata'),
(466, 93, 'tetu', 'dedan kimanthi'),
(467, 93, 'tetu', 'wamagana'),
(468, 93, 'tetu', 'aguthi/gaaki'),
(469, 94, 'kieni', 'mweiga'),
(470, 94, 'kieni', 'naromoru kiamathaga'),
(471, 94, 'kieni', 'mwiyogo/endarasha'),
(472, 94, 'kieni', 'mugunda'),
(473, 94, 'kieni', 'gatarakwa'),
(474, 94, 'kieni', 'thegu river'),
(475, 94, 'kieni', 'kabaru'),
(476, 94, 'kieni', 'gakawa'),
(477, 95, 'mathira', 'ruguru'),
(478, 95, 'mathira', 'magutu'),
(479, 95, 'mathira', 'iriaini'),
(480, 95, 'mathira', 'konyu'),
(481, 95, 'mathira', 'kirimukuyu'),
(482, 95, 'mathira', 'karatina town'),
(483, 96, 'othaya', 'mahiga'),
(484, 96, 'othaya', 'iria-ini'),
(485, 96, 'othaya', 'chinga'),
(486, 96, 'othaya', 'karima'),
(487, 97, 'mukurweini', 'gikondi'),
(488, 97, 'mukurweini', 'rugi'),
(489, 97, 'mukurweini', 'mukurwe-ini west'),
(490, 97, 'mukurweini', 'mukurwe-ini central'),
(491, 98, 'nyeri town', 'kiganjo/mathari'),
(492, 98, 'nyeri town', 'rware'),
(493, 98, 'nyeri town', 'gatitu/muruguru'),
(494, 98, 'nyeri town', 'ruring\'u'),
(495, 98, 'nyeri town', 'kamakwa/mukaro'),
(496, 99, 'mwea', 'mutithi'),
(497, 99, 'mwea', 'kangai'),
(498, 99, 'mwea', 'thiba'),
(499, 99, 'mwea', 'wamumu'),
(500, 99, 'mwea', 'nyangati'),
(501, 99, 'mwea', 'murinduko'),
(502, 99, 'mwea', 'gathigiriri'),
(503, 99, 'mwea', 'tebere'),
(504, 100, 'gichugu', 'kabare'),
(505, 100, 'gichugu', 'baragwi'),
(506, 100, 'gichugu', 'njukiini'),
(507, 100, 'gichugu', 'ngariama'),
(508, 100, 'gichugu', 'karumandi'),
(509, 101, 'ndia', 'mukure'),
(510, 101, 'ndia', 'kiine'),
(511, 101, 'ndia', 'kariti'),
(512, 102, 'kirinyaga central', 'mutira'),
(513, 102, 'kirinyaga central', 'kanyeki-ini'),
(514, 102, 'kirinyaga central', 'kerugoya'),
(515, 102, 'kirinyaga central', 'inoi'),
(516, 103, 'kangema', 'kanyenyaini'),
(517, 103, 'kangema', 'muguru'),
(518, 103, 'kangema', 'rwathia'),
(519, 104, 'mathioya', 'gitugi'),
(520, 104, 'mathioya', 'kiru'),
(521, 104, 'mathioya', 'kamacharia'),
(522, 105, 'kiharu', 'wangu'),
(523, 105, 'kiharu', 'mugoiri'),
(524, 105, 'kiharu', 'mbiri'),
(525, 105, 'kiharu', 'township'),
(526, 105, 'kiharu', 'murarandia'),
(527, 105, 'kiharu', 'gaturi'),
(528, 106, 'kigumo', 'kahumbu'),
(529, 106, 'kigumo', 'muthithi'),
(530, 106, 'kigumo', 'kigumo'),
(531, 106, 'kigumo', 'kangari'),
(532, 106, 'kigumo', 'kinyona'),
(533, 107, 'maragwa', 'kimorori/wempa'),
(534, 107, 'maragwa', 'makuyu'),
(535, 107, 'maragwa', 'kambiti'),
(536, 107, 'maragwa', 'kamahuha'),
(537, 107, 'maragwa', 'ichagaki'),
(538, 107, 'maragwa', 'nginda'),
(539, 108, 'kandara', 'ng\'araria'),
(540, 108, 'kandara', 'muruka'),
(541, 108, 'kandara', 'kagundu-ini'),
(542, 108, 'kandara', 'gaichanjiru'),
(543, 108, 'kandara', 'ithiru'),
(544, 108, 'kandara', 'ruchu'),
(545, 109, 'gatanga', 'ithanga'),
(546, 109, 'gatanga', 'kakuzi/mitubiri'),
(547, 109, 'gatanga', 'mugumo-ini'),
(548, 109, 'gatanga', 'kihumbu-ini'),
(549, 109, 'gatanga', 'gatanga'),
(550, 109, 'gatanga', 'kariara'),
(551, 110, 'gatundu south', 'kiamwangi'),
(552, 110, 'gatundu south', 'kiganjo'),
(553, 110, 'gatundu south', 'ndarugu'),
(554, 110, 'gatundu south', 'ngenda'),
(555, 111, 'gatundu north', 'gituamba'),
(556, 111, 'gatundu north', 'githobokoni'),
(557, 111, 'gatundu north', 'chania'),
(558, 111, 'gatundu north', 'mang\'u'),
(559, 112, 'juja', 'murera'),
(560, 112, 'juja', 'theta'),
(561, 112, 'juja', 'juja'),
(562, 112, 'juja', 'witeithie'),
(563, 112, 'juja', 'kalimoni'),
(564, 113, 'thika town', 'township'),
(565, 113, 'thika town', 'kamenu'),
(566, 113, 'thika town', 'hospital'),
(567, 113, 'thika town', 'gatuanyaga'),
(568, 113, 'thika town', 'ngoliba'),
(569, 114, 'ruiru', 'gitothua'),
(570, 114, 'ruiru', 'biashara'),
(571, 114, 'ruiru', 'gatongora'),
(572, 114, 'ruiru', 'kahawa sukari'),
(573, 114, 'ruiru', 'kahawa wendani'),
(574, 114, 'ruiru', 'kiuu'),
(575, 114, 'ruiru', 'mwiki'),
(576, 114, 'ruiru', 'mwihoko'),
(577, 115, 'githunguri', 'githunguri'),
(578, 115, 'githunguri', 'githiga'),
(579, 115, 'githunguri', 'ikinu'),
(580, 115, 'githunguri', 'ngewa'),
(581, 115, 'githunguri', 'komothai'),
(582, 116, 'kiambu', 'ting\'ang\'a'),
(583, 116, 'kiambu', 'ndumberi'),
(584, 116, 'kiambu', 'riabai'),
(585, 116, 'kiambu', 'township'),
(586, 117, 'kiambaa', 'cianda'),
(587, 117, 'kiambaa', 'karuri'),
(588, 117, 'kiambaa', 'ndenderu'),
(589, 117, 'kiambaa', 'muchatha'),
(590, 117, 'kiambaa', 'kihara'),
(591, 118, 'kabete', 'gitaru'),
(592, 118, 'kabete', 'muguga'),
(593, 118, 'kabete', 'nyadhuna'),
(594, 118, 'kabete', 'kabete'),
(595, 118, 'kabete', 'uthiru'),
(596, 119, 'kikuyu', 'karai'),
(597, 119, 'kikuyu', 'nachu'),
(598, 119, 'kikuyu', 'sigona'),
(599, 119, 'kikuyu', 'kikuyu'),
(600, 119, 'kikuyu', 'kinoo'),
(601, 120, 'limuru', 'bibirioni'),
(602, 120, 'limuru', 'limuru central'),
(603, 120, 'limuru', 'ndeiya'),
(604, 120, 'limuru', 'limuru east'),
(605, 120, 'limuru', 'ngecha tigoni'),
(606, 121, 'lari', 'kinale'),
(607, 121, 'lari', 'kijabe'),
(608, 121, 'lari', 'nyanduma'),
(609, 121, 'lari', 'kamburu'),
(610, 121, 'lari', 'lari/kirenga'),
(611, 122, 'turkana north', 'kaeris'),
(612, 122, 'turkana north', 'lake zone'),
(613, 122, 'turkana north', 'lapur'),
(614, 122, 'turkana north', 'kaaleng/kaikor'),
(615, 122, 'turkana north', 'kibish'),
(616, 122, 'turkana north', 'nakalale'),
(617, 123, 'turkana west', 'kakuma'),
(618, 123, 'turkana west', 'lopur'),
(619, 123, 'turkana west', 'letea'),
(620, 123, 'turkana west', 'songot'),
(621, 123, 'turkana west', 'kalobeyei'),
(622, 123, 'turkana west', 'lokichoggio'),
(623, 123, 'turkana west', 'nanaam'),
(624, 124, 'turkana central', 'kerio delta'),
(625, 124, 'turkana central', 'kang\'atotha'),
(626, 124, 'turkana central', 'kalokol'),
(627, 124, 'turkana central', 'lodwar township'),
(628, 124, 'turkana central', 'kanamkemer'),
(629, 125, 'loima', 'kotaruk/lobei'),
(630, 125, 'loima', 'turkwel'),
(631, 125, 'loima', 'loima'),
(632, 125, 'loima', 'lokiriama/lorengippi'),
(633, 126, 'turkana south', 'kaputir'),
(634, 126, 'turkana south', 'katilu'),
(635, 126, 'turkana south', 'lobokat'),
(636, 126, 'turkana south', 'kalapata'),
(637, 126, 'turkana south', 'lokichar'),
(638, 127, 'turkana east', 'kapedo/napeitom'),
(639, 127, 'turkana east', 'katilia'),
(640, 127, 'turkana east', 'lokori/kochodin'),
(641, 128, 'kapenguria', 'riwo'),
(642, 128, 'kapenguria', 'kapenguria'),
(643, 128, 'kapenguria', 'mnagei'),
(644, 128, 'kapenguria', 'siyoi'),
(645, 128, 'kapenguria', 'endugh'),
(646, 128, 'kapenguria', 'sook'),
(647, 129, 'sigor', 'sekerr'),
(648, 129, 'sigor', 'masool'),
(649, 129, 'sigor', 'lomut'),
(650, 129, 'sigor', 'weiwei'),
(651, 130, 'kacheliba', 'suam'),
(652, 130, 'kacheliba', 'kodich'),
(653, 130, 'kacheliba', 'kapckok'),
(654, 130, 'kacheliba', 'kasei'),
(655, 130, 'kacheliba', 'kiwawa'),
(656, 130, 'kacheliba', 'alale'),
(657, 131, 'pokot south', 'chepareria'),
(658, 131, 'pokot south', 'batei'),
(659, 131, 'pokot south', 'lelan'),
(660, 131, 'pokot south', 'tapach'),
(661, 132, 'samburu west', 'lodokejek'),
(662, 132, 'samburu west', 'suguta marmar'),
(663, 132, 'samburu west', 'maralal'),
(664, 132, 'samburu west', 'loosuk'),
(665, 132, 'samburu west', 'poro'),
(666, 133, 'samburu north', 'el-barta'),
(667, 133, 'samburu north', 'nachola'),
(668, 133, 'samburu north', 'ndoto'),
(669, 133, 'samburu north', 'nyiro'),
(670, 133, 'samburu north', 'angata nanyokie'),
(671, 133, 'samburu north', 'baawa'),
(672, 134, 'samburu east', 'waso'),
(673, 134, 'samburu east', 'wamba west'),
(674, 134, 'samburu east', 'wamba east'),
(675, 134, 'samburu east', 'wamba north'),
(676, 135, 'kwanza', 'kapomboi'),
(677, 135, 'kwanza', 'kwanza'),
(678, 135, 'kwanza', 'keiyo'),
(679, 135, 'kwanza', 'bidii'),
(680, 136, 'endebess', 'chepchoina'),
(681, 136, 'endebess', 'endebess'),
(682, 136, 'endebess', 'matumbei'),
(683, 137, 'saboti', 'kinyoro'),
(684, 137, 'saboti', 'matisi'),
(685, 137, 'saboti', 'tuwani'),
(686, 137, 'saboti', 'saboti'),
(687, 137, 'saboti', 'machewa'),
(688, 138, 'kiminini', 'kiminini'),
(689, 138, 'kiminini', 'waitaluk'),
(690, 138, 'kiminini', 'sirende'),
(691, 138, 'kiminini', 'hospital'),
(692, 138, 'kiminini', 'sikhendu'),
(693, 138, 'kiminini', 'nabiswa'),
(694, 139, 'cherangany', 'sinyerere'),
(695, 139, 'cherangany', 'makutano'),
(696, 139, 'cherangany', 'kaplamai'),
(697, 139, 'cherangany', 'motosiet'),
(698, 139, 'cherangany', 'cherangany/suwerwa'),
(699, 139, 'cherangany', 'chepsiro/kiptoror'),
(700, 139, 'cherangany', 'sitatunga'),
(701, 140, 'soy', 'moi\'s bridge'),
(702, 140, 'soy', 'kapkures'),
(703, 140, 'soy', 'ziwa'),
(704, 140, 'soy', 'segero/barsombe'),
(705, 140, 'soy', 'kipsomba'),
(706, 140, 'soy', 'soy'),
(707, 140, 'soy', 'kuinet/kapsuswa'),
(708, 141, 'turbo', 'ngenyilel'),
(709, 141, 'turbo', 'tapsagoi'),
(710, 141, 'turbo', 'kamagut'),
(711, 141, 'turbo', 'kiplombe'),
(712, 141, 'turbo', 'kapsaos'),
(713, 141, 'turbo', 'huruma'),
(714, 142, 'moiben', 'tembelio'),
(715, 142, 'moiben', 'sergoit'),
(716, 142, 'moiben', 'karuna/meibeki'),
(717, 142, 'moiben', 'moiben'),
(718, 142, 'moiben', 'kimumu'),
(719, 143, 'ainabkoi', 'kapsoya'),
(720, 143, 'ainabkoi', 'kaptagat'),
(721, 143, 'ainabkoi', 'ainabkoi/olare'),
(722, 144, 'kapseret', 'simat/kapseret'),
(723, 144, 'kapseret', 'kipkenyo'),
(724, 144, 'kapseret', 'ngeria'),
(725, 144, 'kapseret', 'megun'),
(726, 144, 'kapseret', 'langas'),
(727, 145, 'kesses', 'racecourse'),
(728, 145, 'kesses', 'cheptiret/kipchamo'),
(729, 145, 'kesses', 'tulwet/chuiyat'),
(730, 145, 'kesses', 'tarakwa'),
(731, 146, 'marakwet east', 'kapyego'),
(732, 146, 'marakwet east', 'sambirir'),
(733, 146, 'marakwet east', 'endo'),
(734, 146, 'marakwet east', 'embobut / embulot'),
(735, 147, 'marakwet west', 'lelan'),
(736, 147, 'marakwet west', 'sengwer'),
(737, 147, 'marakwet west', 'cherang\'any/chebororwa'),
(738, 147, 'marakwet west', 'moiben/kuserwo'),
(739, 147, 'marakwet west', 'kapsowar'),
(740, 147, 'marakwet west', 'arror'),
(741, 148, 'keiyo north', 'emsoo'),
(742, 148, 'keiyo north', 'kamariny'),
(743, 148, 'keiyo north', 'kapchemutwa'),
(744, 148, 'keiyo north', 'tambach'),
(745, 149, 'keiyo south', 'kaptarakwa'),
(746, 149, 'keiyo south', 'chepkorio'),
(747, 149, 'keiyo south', 'soy north'),
(748, 149, 'keiyo south', 'soy south'),
(749, 149, 'keiyo south', 'kabiemit'),
(750, 149, 'keiyo south', 'metkei'),
(751, 150, 'tinderet', 'songhor/soba'),
(752, 150, 'tinderet', 'tindiret'),
(753, 150, 'tinderet', 'chemelil/chemase'),
(754, 150, 'tinderet', 'kapsimotwo'),
(755, 151, 'aldai', 'kabwareng'),
(756, 151, 'aldai', 'terik'),
(757, 151, 'aldai', 'kemeloi-maraba'),
(758, 151, 'aldai', 'kobujoi'),
(759, 151, 'aldai', 'kaptumo-kaboi'),
(760, 151, 'aldai', 'koyo-ndurio'),
(761, 152, 'nandi hills', 'nandi hills'),
(762, 152, 'nandi hills', 'chepkunyuk'),
(763, 152, 'nandi hills', 'ol\'lessos'),
(764, 152, 'nandi hills', 'kapchorua'),
(765, 153, 'chesumei', 'chemundu/kapng\'etuny'),
(766, 153, 'chesumei', 'kosirai'),
(767, 153, 'chesumei', 'lelmokwo/ngechek'),
(768, 153, 'chesumei', 'kaptel/kamoiywo'),
(769, 153, 'chesumei', 'kiptuya'),
(770, 154, 'emgwen', 'chepkumia'),
(771, 154, 'emgwen', 'kapkangani'),
(772, 154, 'emgwen', 'kapsabet'),
(773, 154, 'emgwen', 'kilibwoni'),
(774, 155, 'mosop', 'chepterwai'),
(775, 155, 'mosop', 'kipkaren'),
(776, 155, 'mosop', 'kurgung/surungai'),
(777, 155, 'mosop', 'kabiyet'),
(778, 155, 'mosop', 'ndalat'),
(779, 155, 'mosop', 'kabisaga'),
(780, 155, 'mosop', 'sangalo/kebulonik'),
(781, 156, 'tiaty', 'tirioko'),
(782, 156, 'tiaty', 'kolowa'),
(783, 156, 'tiaty', 'ribkwo'),
(784, 156, 'tiaty', 'silale'),
(785, 156, 'tiaty', 'loiyamorock'),
(786, 156, 'tiaty', 'tangulbei/korossi'),
(787, 156, 'tiaty', 'churo/amaya'),
(788, 157, 'baringo  north', 'barwessa'),
(789, 157, 'baringo  north', 'kabartonjo'),
(790, 157, 'baringo  north', 'saimo/kipsaraman'),
(791, 157, 'baringo  north', 'saimo/soi'),
(792, 157, 'baringo  north', 'bartabwa'),
(793, 158, 'baringo central', 'kabarnet'),
(794, 158, 'baringo central', 'sacho'),
(795, 158, 'baringo central', 'tenges'),
(796, 158, 'baringo central', 'ewalel chapchap'),
(797, 158, 'baringo central', 'kapropita'),
(798, 159, 'baringo south', 'marigat'),
(799, 159, 'baringo south', 'ilchamus'),
(800, 159, 'baringo south', 'mochongoi'),
(801, 159, 'baringo south', 'mukutani'),
(802, 160, 'mogotio', 'mogotio'),
(803, 160, 'mogotio', 'emining'),
(804, 160, 'mogotio', 'kisanana'),
(805, 161, 'eldama ravine', 'lembus'),
(806, 161, 'eldama ravine', 'lembus kwen'),
(807, 161, 'eldama ravine', 'ravine'),
(808, 161, 'eldama ravine', 'mumberes/maji mazuri'),
(809, 161, 'eldama ravine', 'lembus/perkerra'),
(810, 161, 'eldama ravine', 'koibatek'),
(811, 162, 'laikipia west', 'olmoran'),
(812, 162, 'laikipia west', 'rumuruti township'),
(813, 162, 'laikipia west', 'kinamba'),
(814, 162, 'laikipia west', 'marmanet'),
(815, 162, 'laikipia west', 'igwamiti'),
(816, 162, 'laikipia west', 'salama'),
(817, 163, 'laikipia east', 'ngobit'),
(818, 163, 'laikipia east', 'tigithi'),
(819, 163, 'laikipia east', 'thingithu'),
(820, 163, 'laikipia east', 'nanyuki'),
(821, 163, 'laikipia east', 'umande'),
(822, 164, 'laikipia north', 'sosian'),
(823, 164, 'laikipia north', 'segera'),
(824, 164, 'laikipia north', 'mukogondo west'),
(825, 164, 'laikipia north', 'mukogondo east'),
(826, 165, 'molo', 'mariashoni'),
(827, 165, 'molo', 'elburgon'),
(828, 165, 'molo', 'turi'),
(829, 165, 'molo', 'molo'),
(830, 166, 'njoro', 'maunarok'),
(831, 166, 'njoro', 'mauche'),
(832, 166, 'njoro', 'kihingo'),
(833, 166, 'njoro', 'nessuit'),
(834, 166, 'njoro', 'lare'),
(835, 166, 'njoro', 'njoro'),
(836, 167, 'naivasha', 'biashara'),
(837, 167, 'naivasha', 'hells gate'),
(838, 167, 'naivasha', 'lakeview'),
(839, 167, 'naivasha', 'maai-mahiu'),
(840, 167, 'naivasha', 'maiella'),
(841, 167, 'naivasha', 'olkaria'),
(842, 167, 'naivasha', 'naivasha east'),
(843, 167, 'naivasha', 'viwandani'),
(844, 168, 'gilgil', 'gilgil'),
(845, 168, 'gilgil', 'elementaita'),
(846, 168, 'gilgil', 'mbaruk/eburu'),
(847, 168, 'gilgil', 'malewa west'),
(848, 168, 'gilgil', 'murindati'),
(849, 169, 'kuresoi south', 'amalo'),
(850, 169, 'kuresoi south', 'keringet'),
(851, 169, 'kuresoi south', 'kiptagich'),
(852, 169, 'kuresoi south', 'tinet'),
(853, 170, 'kuresoi north', 'kiptororo'),
(854, 170, 'kuresoi north', 'nyota'),
(855, 170, 'kuresoi north', 'sirikwa'),
(856, 170, 'kuresoi north', 'kamara'),
(857, 171, 'subukia', 'subukia'),
(858, 171, 'subukia', 'waseges'),
(859, 171, 'subukia', 'kabazi'),
(860, 172, 'rongai', 'menengai west'),
(861, 172, 'rongai', 'soin'),
(862, 172, 'rongai', 'visoi'),
(863, 172, 'rongai', 'mosop'),
(864, 172, 'rongai', 'solai'),
(865, 173, 'bahati', 'dundori'),
(866, 173, 'bahati', 'kabatini'),
(867, 173, 'bahati', 'kiamaina'),
(868, 173, 'bahati', 'lanet/umoja'),
(869, 173, 'bahati', 'bahati'),
(870, 174, 'nakuru town west', 'barut'),
(871, 174, 'nakuru town west', 'london'),
(872, 174, 'nakuru town west', 'kaptembwo'),
(873, 174, 'nakuru town west', 'kapkures'),
(874, 174, 'nakuru town west', 'rhoda'),
(875, 174, 'nakuru town west', 'shaabab'),
(876, 175, 'nakuru town east', 'biashara'),
(877, 175, 'nakuru town east', 'kivumbini'),
(878, 175, 'nakuru town east', 'flamingo'),
(879, 175, 'nakuru town east', 'menengai'),
(880, 175, 'nakuru town east', 'nakuru east'),
(881, 176, 'kilgoris', 'kilgoris central'),
(882, 176, 'kilgoris', 'keyian'),
(883, 176, 'kilgoris', 'angata barikoi'),
(884, 176, 'kilgoris', 'shankoe'),
(885, 176, 'kilgoris', 'kimintet'),
(886, 176, 'kilgoris', 'lolgorian'),
(887, 177, 'emurua dikirr', 'ilkerin'),
(888, 177, 'emurua dikirr', 'ololmasani'),
(889, 177, 'emurua dikirr', 'mogondo'),
(890, 177, 'emurua dikirr', 'kapsasian'),
(891, 178, 'narok north', 'olpusimoru'),
(892, 178, 'narok north', 'olokurto'),
(893, 178, 'narok north', 'narok town'),
(894, 178, 'narok north', 'nkareta'),
(895, 178, 'narok north', 'olorropil'),
(896, 178, 'narok north', 'melili'),
(897, 179, 'narok east', 'mosiro'),
(898, 179, 'narok east', 'ildamat'),
(899, 179, 'narok east', 'keekonyokie'),
(900, 179, 'narok east', 'suswa'),
(901, 180, 'narok south', 'majimoto/naroosura'),
(902, 180, 'narok south', 'ololulung\'a'),
(903, 180, 'narok south', 'melelo'),
(904, 180, 'narok south', 'loita'),
(905, 180, 'narok south', 'sogoo'),
(906, 180, 'narok south', 'sagamian'),
(907, 181, 'narok west', 'ilmotiok'),
(908, 181, 'narok west', 'mara'),
(909, 181, 'narok west', 'siana'),
(910, 181, 'narok west', 'naikarra'),
(911, 182, 'kajiado north', 'olkeri'),
(912, 182, 'kajiado north', 'ongata rongai'),
(913, 182, 'kajiado north', 'nkaimurunya'),
(914, 182, 'kajiado north', 'oloolua'),
(915, 182, 'kajiado north', 'ngong'),
(916, 183, 'kajiado central', 'purko'),
(917, 183, 'kajiado central', 'ildamat'),
(918, 183, 'kajiado central', 'dalalekutuk'),
(919, 183, 'kajiado central', 'matapato north'),
(920, 183, 'kajiado central', 'matapato south'),
(921, 184, 'kajiado east', 'kaputiei north'),
(922, 184, 'kajiado east', 'kitengela'),
(923, 184, 'kajiado east', 'oloosirkon/sholinke'),
(924, 184, 'kajiado east', 'kenyawa-poka'),
(925, 184, 'kajiado east', 'imaroro'),
(926, 185, 'kajiado west', 'keekonyokie'),
(927, 185, 'kajiado west', 'iloodokilani'),
(928, 185, 'kajiado west', 'magadi'),
(929, 185, 'kajiado west', 'ewuaso oonkidong\'i'),
(930, 185, 'kajiado west', 'mosiro'),
(931, 186, 'kajiado south', 'entonet/lenkisim'),
(932, 186, 'kajiado south', 'mbirikani/eselenkei'),
(933, 186, 'kajiado south', 'kuku'),
(934, 186, 'kajiado south', 'rombo'),
(935, 186, 'kajiado south', 'kimana'),
(936, 187, 'kipkelion east', 'londiani'),
(937, 187, 'kipkelion east', 'kedowa/kimugul'),
(938, 187, 'kipkelion east', 'chepseon'),
(939, 187, 'kipkelion east', 'tendeno/sorget'),
(940, 188, 'kipkelion west', 'kunyak'),
(941, 188, 'kipkelion west', 'kamasian'),
(942, 188, 'kipkelion west', 'kipkelion'),
(943, 188, 'kipkelion west', 'chilchila'),
(944, 189, 'ainamoi', 'kapsoit'),
(945, 189, 'ainamoi', 'ainamoi'),
(946, 189, 'ainamoi', 'kapkugerwet'),
(947, 189, 'ainamoi', 'kipchebor'),
(948, 189, 'ainamoi', 'kipchimchim'),
(949, 189, 'ainamoi', 'kapsaos'),
(950, 190, 'bureti', 'kisiara'),
(951, 190, 'bureti', 'tebesonik'),
(952, 190, 'bureti', 'cheboin'),
(953, 190, 'bureti', 'chemosot'),
(954, 190, 'bureti', 'litein'),
(955, 190, 'bureti', 'cheplanget'),
(956, 190, 'bureti', 'kapkatet'),
(957, 191, 'belgut', 'waldai'),
(958, 191, 'belgut', 'kabianga'),
(959, 191, 'belgut', 'cheptororiet/seretut'),
(960, 191, 'belgut', 'chaik'),
(961, 191, 'belgut', 'kapsuser'),
(962, 192, 'sigowet/soin', 'sigowet'),
(963, 192, 'sigowet/soin', 'kaplelartet'),
(964, 192, 'sigowet/soin', 'soliat'),
(965, 192, 'sigowet/soin', 'soin'),
(966, 193, 'sotik', 'ndanai/abosi'),
(967, 193, 'sotik', 'chemagel'),
(968, 193, 'sotik', 'kipsonoi'),
(969, 193, 'sotik', 'kapletundo'),
(970, 193, 'sotik', 'rongena/manaret'),
(971, 194, 'chepalungu', 'kong\'asis'),
(972, 194, 'chepalungu', 'nyangores'),
(973, 194, 'chepalungu', 'sigor'),
(974, 194, 'chepalungu', 'chebunyo'),
(975, 194, 'chepalungu', 'siongiroi'),
(976, 195, 'bomet east', 'merigi'),
(977, 195, 'bomet east', 'kembu'),
(978, 195, 'bomet east', 'longisa'),
(979, 195, 'bomet east', 'kipreres'),
(980, 195, 'bomet east', 'chemaner'),
(981, 196, 'bomet central', 'silibwet township'),
(982, 196, 'bomet central', 'ndaraweta'),
(983, 196, 'bomet central', 'singorwet'),
(984, 196, 'bomet central', 'chesoen'),
(985, 196, 'bomet central', 'mutarakwa'),
(986, 197, 'konoin', 'chepchabas'),
(987, 197, 'konoin', 'kimulot'),
(988, 197, 'konoin', 'mogogosiek'),
(989, 197, 'konoin', 'boito'),
(990, 197, 'konoin', 'embomos'),
(991, 198, 'lugari', 'mautuma'),
(992, 198, 'lugari', 'lugari'),
(993, 198, 'lugari', 'lumakanda'),
(994, 198, 'lugari', 'chekalini'),
(995, 198, 'lugari', 'chevaywa'),
(996, 198, 'lugari', 'lwandeti'),
(997, 199, 'likuyani', 'likuyani'),
(998, 199, 'likuyani', 'sango'),
(999, 199, 'likuyani', 'kongoni'),
(1000, 199, 'likuyani', 'nzoia'),
(1001, 199, 'likuyani', 'sinoko'),
(1002, 200, 'malava', 'west kabras'),
(1003, 200, 'malava', 'chemuche'),
(1004, 200, 'malava', 'east kabras'),
(1005, 200, 'malava', 'butali/chegulo'),
(1006, 200, 'malava', 'manda-shivanga'),
(1007, 200, 'malava', 'shirugu-mugai'),
(1008, 200, 'malava', 'south kabras'),
(1009, 201, 'lurambi', 'butsotso east'),
(1010, 201, 'lurambi', 'butsotso south'),
(1011, 201, 'lurambi', 'butsotso central'),
(1012, 201, 'lurambi', 'sheywe'),
(1013, 201, 'lurambi', 'mahiakalo'),
(1014, 201, 'lurambi', 'shirere'),
(1015, 202, 'navakholo', 'ingostse-mathia'),
(1016, 202, 'navakholo', 'shinoyi-shikomari-'),
(1017, 202, 'navakholo', 'bunyala west'),
(1018, 202, 'navakholo', 'bunyala east'),
(1019, 202, 'navakholo', 'bunyala central'),
(1020, 203, 'mumias west', 'mumias central'),
(1021, 203, 'mumias west', 'mumias north'),
(1022, 203, 'mumias west', 'etenje'),
(1023, 203, 'mumias west', 'musanda'),
(1024, 204, 'mumias east', 'lubinu/lusheya'),
(1025, 204, 'mumias east', 'isongo/makunga/malaha'),
(1026, 204, 'mumias east', 'east wanga'),
(1027, 205, 'matungu', 'koyonzo'),
(1028, 205, 'matungu', 'kholera'),
(1029, 205, 'matungu', 'khalaba'),
(1030, 205, 'matungu', 'mayoni'),
(1031, 205, 'matungu', 'namamali'),
(1032, 206, 'butere', 'marama west'),
(1033, 206, 'butere', 'marama central'),
(1034, 206, 'butere', 'marenyo - shianda'),
(1035, 206, 'butere', 'marama north'),
(1036, 206, 'butere', 'marama south'),
(1037, 207, 'khwisero', 'kisa north'),
(1038, 207, 'khwisero', 'kisa east'),
(1039, 207, 'khwisero', 'kisa west'),
(1040, 207, 'khwisero', 'kisa central'),
(1041, 208, 'shinyalu', 'isukha north'),
(1042, 208, 'shinyalu', 'murhanda'),
(1043, 208, 'shinyalu', 'isukha central'),
(1044, 208, 'shinyalu', 'isukha south'),
(1045, 208, 'shinyalu', 'isukha east'),
(1046, 208, 'shinyalu', 'isukha west'),
(1047, 209, 'ikolomani', 'idakho south'),
(1048, 209, 'ikolomani', 'idakho east'),
(1049, 209, 'ikolomani', 'idakho north'),
(1050, 209, 'ikolomani', 'idakho central'),
(1051, 210, 'vihiga', 'lugaga-wamuluma'),
(1052, 210, 'vihiga', 'south maragoli'),
(1053, 210, 'vihiga', 'central maragoli'),
(1054, 210, 'vihiga', 'mungoma'),
(1055, 211, 'sabatia', 'lyaduywa/izava'),
(1056, 211, 'sabatia', 'west sabatia'),
(1057, 211, 'sabatia', 'chavakali'),
(1058, 211, 'sabatia', 'north maragoli'),
(1059, 211, 'sabatia', 'wodanga'),
(1060, 211, 'sabatia', 'busali'),
(1061, 212, 'hamisi', 'shiru'),
(1062, 212, 'hamisi', 'muhudu'),
(1063, 212, 'hamisi', 'shamakhokho'),
(1064, 212, 'hamisi', 'gisambai'),
(1065, 212, 'hamisi', 'banja'),
(1066, 212, 'hamisi', 'tambua'),
(1067, 212, 'hamisi', 'jepkoyai'),
(1068, 213, 'luanda', 'luanda township'),
(1069, 213, 'luanda', 'wemilabi'),
(1070, 213, 'luanda', 'mwibona'),
(1071, 213, 'luanda', 'luanda south'),
(1072, 213, 'luanda', 'emabungo'),
(1073, 214, 'emuhaya', 'north east bunyore'),
(1074, 214, 'emuhaya', 'central bunyore'),
(1075, 214, 'emuhaya', 'west bunyore'),
(1076, 215, 'mt.elgon', 'cheptais'),
(1077, 215, 'mt.elgon', 'chesikaki'),
(1078, 215, 'mt.elgon', 'chepyuk'),
(1079, 215, 'mt.elgon', 'kapkateny'),
(1080, 215, 'mt.elgon', 'kaptama'),
(1081, 215, 'mt.elgon', 'elgon'),
(1082, 216, 'sirisia', 'namwela'),
(1083, 216, 'sirisia', 'malakisi/south kulisiru'),
(1084, 216, 'sirisia', 'lwandanyi'),
(1085, 217, 'kabuchai', 'kabuchai/chwele'),
(1086, 217, 'kabuchai', 'west nalondo'),
(1087, 217, 'kabuchai', 'bwake/luuya'),
(1088, 217, 'kabuchai', 'mukuyuni'),
(1089, 218, 'bumula', 'south bukusu'),
(1090, 218, 'bumula', 'bumula'),
(1091, 218, 'bumula', 'khasoko'),
(1092, 218, 'bumula', 'kabula'),
(1093, 218, 'bumula', 'kimaeti'),
(1094, 218, 'bumula', 'west bukusu'),
(1095, 218, 'bumula', 'siboti'),
(1096, 219, 'kanduyi', 'bukembe west'),
(1097, 219, 'kanduyi', 'bukembe east'),
(1098, 219, 'kanduyi', 'township'),
(1099, 219, 'kanduyi', 'khalaba'),
(1100, 219, 'kanduyi', 'musikoma'),
(1101, 219, 'kanduyi', 'east sang\'alo'),
(1102, 219, 'kanduyi', 'marakaru/tuuti'),
(1103, 219, 'kanduyi', 'sang\'alo west'),
(1104, 220, 'webuye east', 'mihuu'),
(1105, 220, 'webuye east', 'ndivisi'),
(1106, 220, 'webuye east', 'maraka'),
(1107, 221, 'webuye west', 'misikhu'),
(1108, 221, 'webuye west', 'sitikho'),
(1109, 221, 'webuye west', 'matulo'),
(1110, 221, 'webuye west', 'bokoli'),
(1111, 222, 'kimilili', 'kimilili'),
(1112, 222, 'kimilili', 'kibingei'),
(1113, 222, 'kimilili', 'maeni'),
(1114, 222, 'kimilili', 'kamukuywa'),
(1115, 223, 'tongaren', 'mbakalo'),
(1116, 223, 'tongaren', 'naitiri/kabuyefwe'),
(1117, 223, 'tongaren', 'milima'),
(1118, 223, 'tongaren', 'ndalu/ tabani'),
(1119, 223, 'tongaren', 'tongaren'),
(1120, 223, 'tongaren', 'soysambu/ mitua'),
(1121, 224, 'teso north', 'malaba central'),
(1122, 224, 'teso north', 'malaba north'),
(1123, 224, 'teso north', 'ang\'urai south'),
(1124, 224, 'teso north', 'ang\'urai north'),
(1125, 224, 'teso north', 'ang\'urai east'),
(1126, 224, 'teso north', 'malaba south'),
(1127, 225, 'teso south', 'ang\'orom'),
(1128, 225, 'teso south', 'chakol south'),
(1129, 225, 'teso south', 'chakol north'),
(1130, 225, 'teso south', 'amukura west'),
(1131, 225, 'teso south', 'amukura east'),
(1132, 225, 'teso south', 'amukura central'),
(1133, 226, 'nambale', 'nambale township'),
(1134, 226, 'nambale', 'bukhayo north/waltsi'),
(1135, 226, 'nambale', 'bukhayo east'),
(1136, 226, 'nambale', 'bukhayo central'),
(1137, 227, 'matayos', 'bukhayo west'),
(1138, 227, 'matayos', 'mayenje'),
(1139, 227, 'matayos', 'matayos south'),
(1140, 227, 'matayos', 'busibwabo'),
(1141, 227, 'matayos', 'burumba'),
(1142, 228, 'butula', 'marachi west'),
(1143, 228, 'butula', 'kingandole'),
(1144, 228, 'butula', 'marachi central'),
(1145, 228, 'butula', 'marachi east'),
(1146, 228, 'butula', 'marachi north'),
(1147, 228, 'butula', 'elugulu'),
(1148, 229, 'funyula', 'namboboto nambuku'),
(1149, 229, 'funyula', 'nangina'),
(1150, 229, 'funyula', 'ageng\'a nanguba'),
(1151, 229, 'funyula', 'bwiri'),
(1152, 230, 'budalangi', 'bunyala central'),
(1153, 230, 'budalangi', 'bunyala north'),
(1154, 230, 'budalangi', 'bunyala west'),
(1155, 230, 'budalangi', 'bunyala south'),
(1156, 231, 'ugenya', 'west ugenya'),
(1157, 231, 'ugenya', 'ukwala'),
(1158, 231, 'ugenya', 'north ugenya'),
(1159, 231, 'ugenya', 'east ugenya'),
(1160, 290, 'ugunja', 'sidindi'),
(1161, 290, 'ugunja', 'sigomere'),
(1162, 290, 'ugunja', 'ugunja'),
(1163, 232, 'alego usonga', 'usonga'),
(1164, 232, 'alego usonga', 'west alego'),
(1165, 232, 'alego usonga', 'central alego'),
(1166, 232, 'alego usonga', 'siaya township'),
(1167, 232, 'alego usonga', 'north alego'),
(1168, 232, 'alego usonga', 'south east alego'),
(1169, 233, 'gem', 'north gem'),
(1170, 233, 'gem', 'west gem'),
(1171, 233, 'gem', 'central gem'),
(1172, 233, 'gem', 'yala township'),
(1173, 233, 'gem', 'east gem'),
(1174, 233, 'gem', 'south gem'),
(1175, 234, 'bondo', 'west yimbo'),
(1176, 234, 'bondo', 'central sakwa'),
(1177, 234, 'bondo', 'south sakwa'),
(1178, 234, 'bondo', 'yimbo east'),
(1179, 234, 'bondo', 'west sakwa'),
(1180, 234, 'bondo', 'north sakwa'),
(1181, 235, 'rarieda', 'east asembo'),
(1182, 235, 'rarieda', 'west asembo'),
(1183, 235, 'rarieda', 'north uyoma'),
(1184, 235, 'rarieda', 'south uyoma'),
(1185, 235, 'rarieda', 'west uyoma'),
(1186, 236, 'kisumu east', 'kajulu'),
(1187, 236, 'kisumu east', 'kolwa east'),
(1188, 236, 'kisumu east', 'manyatta \'b\''),
(1189, 236, 'kisumu east', 'nyalenda \'a\''),
(1190, 236, 'kisumu east', 'kolwa central'),
(1191, 237, 'kisumu west', 'south west kisumu'),
(1192, 237, 'kisumu west', 'central kisumu'),
(1193, 237, 'kisumu west', 'kisumu north'),
(1194, 237, 'kisumu west', 'west kisumu'),
(1195, 237, 'kisumu west', 'north west kisumu'),
(1196, 238, 'kisumu central', 'railways'),
(1197, 238, 'kisumu central', 'migosi'),
(1198, 238, 'kisumu central', 'shaurimoyo kaloleni'),
(1199, 238, 'kisumu central', 'market milimani'),
(1200, 238, 'kisumu central', 'kondele'),
(1201, 238, 'kisumu central', 'nyalenda b'),
(1202, 239, 'seme', 'west seme'),
(1203, 239, 'seme', 'central seme'),
(1204, 239, 'seme', 'east seme'),
(1205, 239, 'seme', 'north seme'),
(1206, 240, 'nyando', 'east kano/wawidhi'),
(1207, 240, 'nyando', 'awasi/onjiko'),
(1208, 240, 'nyando', 'ahero'),
(1209, 240, 'nyando', 'kabonyo/kanyagwal'),
(1210, 240, 'nyando', 'kobura'),
(1211, 241, 'muhoroni', 'miwani'),
(1212, 241, 'muhoroni', 'ombeyi'),
(1213, 241, 'muhoroni', 'masogo/nyang\'oma'),
(1214, 241, 'muhoroni', 'chemelil'),
(1215, 241, 'muhoroni', 'muhoroni/koru'),
(1216, 242, 'nyakach', 'south west nyakach'),
(1217, 242, 'nyakach', 'north nyakach'),
(1218, 242, 'nyakach', 'central nyakach'),
(1219, 242, 'nyakach', 'west nyakach'),
(1220, 242, 'nyakach', 'south east nyakach'),
(1221, 243, 'kasipul', 'west kasipul'),
(1222, 243, 'kasipul', 'south kasipul'),
(1223, 243, 'kasipul', 'central kasipul'),
(1224, 243, 'kasipul', 'east kamagak'),
(1225, 243, 'kasipul', 'west kamagak'),
(1226, 244, 'kabondo kasipul', 'kabondo east'),
(1227, 244, 'kabondo kasipul', 'kabondo west'),
(1228, 244, 'kabondo kasipul', 'kokwanyo/kakelo'),
(1229, 244, 'kabondo kasipul', 'kojwach'),
(1230, 245, 'karachuonyo', 'west karachuonyo'),
(1231, 245, 'karachuonyo', 'north karachuonyo'),
(1232, 245, 'karachuonyo', 'central'),
(1233, 245, 'karachuonyo', 'kanyaluo'),
(1234, 245, 'karachuonyo', 'kibiri'),
(1235, 245, 'karachuonyo', 'wangchieng'),
(1236, 245, 'karachuonyo', 'kendu bay town'),
(1237, 246, 'rangwe', 'west gem'),
(1238, 246, 'rangwe', 'east gem'),
(1239, 246, 'rangwe', 'kagan'),
(1240, 246, 'rangwe', 'kochia'),
(1241, 247, 'homa bay town', 'homa bay central'),
(1242, 247, 'homa bay town', 'homa bay arujo'),
(1243, 247, 'homa bay town', 'homa bay west'),
(1244, 247, 'homa bay town', 'homa bay east'),
(1245, 248, 'ndhiwa', 'kwabwai'),
(1246, 248, 'ndhiwa', 'kanyadoto'),
(1247, 248, 'ndhiwa', 'kanyikela'),
(1248, 248, 'ndhiwa', 'north kabuoch'),
(1249, 248, 'ndhiwa', 'kabuoch south/pala'),
(1250, 248, 'ndhiwa', 'kanyamwa kologi'),
(1251, 248, 'ndhiwa', 'kanyamwa kosewe'),
(1252, 249, 'mbita', 'mfangano island'),
(1253, 249, 'mbita', 'rusinga island'),
(1254, 249, 'mbita', 'kasgunga'),
(1255, 249, 'mbita', 'gembe'),
(1256, 249, 'mbita', 'lambwe'),
(1257, 250, 'suba', 'gwassi south'),
(1258, 250, 'suba', 'gwassi north'),
(1259, 250, 'suba', 'kaksingri west'),
(1260, 250, 'suba', 'ruma kaksingri east'),
(1261, 251, 'rongo', 'north kamagambo'),
(1262, 251, 'rongo', 'central kamagambo'),
(1263, 251, 'rongo', 'east kamagambo'),
(1264, 251, 'rongo', 'south kamagambo'),
(1265, 252, 'awendo', 'north sakwa'),
(1266, 252, 'awendo', 'south sakwa'),
(1267, 252, 'awendo', 'west sakwa'),
(1268, 252, 'awendo', 'central sakwa'),
(1269, 253, 'suna east', 'god jope'),
(1270, 253, 'suna east', 'suna central'),
(1271, 253, 'suna east', 'kakrao'),
(1272, 253, 'suna east', 'kwa'),
(1273, 254, 'suna west', 'wiga'),
(1274, 254, 'suna west', 'wasweta ii'),
(1275, 254, 'suna west', 'ragana-oruba'),
(1276, 254, 'suna west', 'wasimbete'),
(1277, 255, 'uriri', 'west kanyamkago'),
(1278, 255, 'uriri', 'north kanyamkago'),
(1279, 255, 'uriri', 'central kanyamkago'),
(1280, 255, 'uriri', 'south kanyamkago'),
(1281, 255, 'uriri', 'east kanyamkago'),
(1282, 256, 'nyatike', 'kachien\'g'),
(1283, 256, 'nyatike', 'kanyasa'),
(1284, 256, 'nyatike', 'north kadem'),
(1285, 256, 'nyatike', 'macalder/kanyarwanda'),
(1286, 256, 'nyatike', 'kaler'),
(1287, 256, 'nyatike', 'got kachola'),
(1288, 256, 'nyatike', 'muhuru'),
(1289, 257, 'kuria west', 'bukira east'),
(1290, 257, 'kuria west', 'bukira centrl/ikerege'),
(1291, 257, 'kuria west', 'isibania'),
(1292, 257, 'kuria west', 'makerero'),
(1293, 257, 'kuria west', 'masaba'),
(1294, 257, 'kuria west', 'tagare'),
(1295, 257, 'kuria west', 'nyamosense/komosoko'),
(1296, 258, 'kuria east', 'gokeharaka/getambwega'),
(1297, 258, 'kuria east', 'ntimaru west'),
(1298, 258, 'kuria east', 'ntimaru east'),
(1299, 258, 'kuria east', 'nyabasi east'),
(1300, 258, 'kuria east', 'nyabasi west'),
(1301, 259, 'bonchari', 'bomariba'),
(1302, 259, 'bonchari', 'bogiakumu'),
(1303, 259, 'bonchari', 'bomorenda'),
(1304, 259, 'bonchari', 'riana'),
(1305, 260, 'south mugirango', 'tabaka'),
(1306, 260, 'south mugirango', 'boikang\'a'),
(1307, 260, 'south mugirango', 'bogetenga'),
(1308, 260, 'south mugirango', 'borabu / chitago'),
(1309, 260, 'south mugirango', 'moticho'),
(1310, 260, 'south mugirango', 'getenga'),
(1311, 261, 'bomachoge borabu', 'bombaba borabu'),
(1312, 261, 'bomachoge borabu', 'boochi borabu'),
(1313, 261, 'bomachoge borabu', 'bokimonge'),
(1314, 261, 'bomachoge borabu', 'magenche'),
(1315, 262, 'bobasi', 'masige west'),
(1316, 262, 'bobasi', 'masige east'),
(1317, 262, 'bobasi', 'bobasi central'),
(1318, 262, 'bobasi', 'nyacheki'),
(1319, 262, 'bobasi', 'bobasi bogetaorio'),
(1320, 262, 'bobasi', 'bobasi chache'),
(1321, 262, 'bobasi', 'sameta/mokwerero'),
(1322, 262, 'bobasi', 'bobasi boitangare'),
(1323, 263, 'bomachoge chache', 'majoge'),
(1324, 263, 'bomachoge chache', 'boochi/tendere'),
(1325, 263, 'bomachoge chache', 'bosoti/sengera'),
(1326, 264, 'nyaribari masaba', 'ichuni'),
(1327, 264, 'nyaribari masaba', 'nyamasibi'),
(1328, 264, 'nyaribari masaba', 'masimba'),
(1329, 264, 'nyaribari masaba', 'gesusu'),
(1330, 264, 'nyaribari masaba', 'kiamokama'),
(1331, 265, 'nyaribari chache', 'bobaracho'),
(1332, 265, 'nyaribari chache', 'kisii central'),
(1333, 265, 'nyaribari chache', 'keumbu'),
(1334, 265, 'nyaribari chache', 'kiogoro'),
(1335, 265, 'nyaribari chache', 'birongo'),
(1336, 265, 'nyaribari chache', 'ibeno'),
(1337, 266, 'kitutu chache north', 'monyerero'),
(1338, 266, 'kitutu chache north', 'sensi'),
(1339, 266, 'kitutu chache north', 'marani'),
(1340, 266, 'kitutu chache north', 'kegogi'),
(1341, 267, 'kitutu chache south', 'bogusero'),
(1342, 267, 'kitutu chache south', 'bogeka'),
(1343, 267, 'kitutu chache south', 'nyakoe'),
(1344, 267, 'kitutu chache south', 'kitutu   central'),
(1345, 267, 'kitutu chache south', 'nyatieko'),
(1346, 268, 'kitutu masaba', 'rigoma'),
(1347, 268, 'kitutu masaba', 'gachuba'),
(1348, 268, 'kitutu masaba', 'kemera'),
(1349, 268, 'kitutu masaba', 'magombo'),
(1350, 268, 'kitutu masaba', 'manga'),
(1351, 268, 'kitutu masaba', 'gesima'),
(1352, 269, 'west mugirango', 'nyamaiya'),
(1353, 269, 'west mugirango', 'bogichora'),
(1354, 269, 'west mugirango', 'bosamaro'),
(1355, 269, 'west mugirango', 'bonyamatuta'),
(1356, 269, 'west mugirango', 'township'),
(1357, 270, 'north mugirango', 'itibo'),
(1358, 270, 'north mugirango', 'bomwagamo'),
(1359, 270, 'north mugirango', 'bokeira'),
(1360, 270, 'north mugirango', 'magwagwa'),
(1361, 270, 'north mugirango', 'ekerenyo'),
(1362, 271, 'borabu', 'mekenene'),
(1363, 271, 'borabu', 'kiabonyoru'),
(1364, 271, 'borabu', 'nyansiongo'),
(1365, 271, 'borabu', 'esise'),
(1366, 272, 'westlands', 'kitisuru'),
(1367, 272, 'westlands', 'parklands/highridge'),
(1368, 272, 'westlands', 'karura'),
(1369, 272, 'westlands', 'kangemi'),
(1370, 272, 'westlands', 'mountain view'),
(1371, 273, 'dagoretti north', 'kilimani'),
(1372, 273, 'dagoretti north', 'kawangware'),
(1373, 273, 'dagoretti north', 'gatina'),
(1374, 273, 'dagoretti north', 'kileleshwa'),
(1375, 273, 'dagoretti north', 'kabiro'),
(1376, 274, 'dagoretti south', 'mutuini'),
(1377, 274, 'dagoretti south', 'ngando'),
(1378, 274, 'dagoretti south', 'riruta'),
(1379, 274, 'dagoretti south', 'uthiru/ruthimitu'),
(1380, 274, 'dagoretti south', 'waithaka'),
(1381, 275, 'langata', 'karen'),
(1382, 275, 'langata', 'nairobi west'),
(1383, 275, 'langata', 'mugumo-ini'),
(1384, 275, 'langata', 'south-c'),
(1385, 275, 'langata', 'nyayo highrise'),
(1386, 276, 'kibra', 'laini saba'),
(1387, 276, 'kibra', 'lindi'),
(1388, 276, 'kibra', 'makina'),
(1389, 276, 'kibra', 'woodley/kenyatta golf'),
(1390, 276, 'kibra', 'sarangombe'),
(1391, 277, 'roysambu', 'githurai'),
(1392, 277, 'roysambu', 'kahawa west'),
(1393, 277, 'roysambu', 'zimmerman'),
(1394, 277, 'roysambu', 'roysambu'),
(1395, 277, 'roysambu', 'kahawa');
INSERT INTO `station` (`id`, `subcounty_id`, `constituency_name`, `ward`) VALUES
(1396, 278, 'kasarani', 'claycity'),
(1397, 278, 'kasarani', 'mwiki'),
(1398, 278, 'kasarani', 'kasarani'),
(1399, 278, 'kasarani', 'njiru'),
(1400, 278, 'kasarani', 'ruai'),
(1401, 279, 'ruaraka', 'baba dogo'),
(1402, 279, 'ruaraka', 'utalii'),
(1403, 279, 'ruaraka', 'mathare north'),
(1404, 279, 'ruaraka', 'lucky summer'),
(1405, 279, 'ruaraka', 'korogocho'),
(1406, 280, 'embakasi south', 'imara daima'),
(1407, 280, 'embakasi south', 'kwa njenga'),
(1408, 280, 'embakasi south', 'kwa reuben'),
(1409, 280, 'embakasi south', 'pipeline'),
(1410, 280, 'embakasi south', 'kware'),
(1411, 281, 'embakasi north', 'kariobangi north'),
(1412, 281, 'embakasi north', 'dandora area i'),
(1413, 281, 'embakasi north', 'dandora area ii'),
(1414, 281, 'embakasi north', 'dandora area iii'),
(1415, 281, 'embakasi north', 'dandora area iv'),
(1416, 282, 'embakasi central', 'kayole north'),
(1417, 282, 'embakasi central', 'kayole central'),
(1418, 282, 'embakasi central', 'kayole south'),
(1419, 282, 'embakasi central', 'komarock'),
(1420, 282, 'embakasi central', 'matopeni'),
(1421, 283, 'embakasi east', 'upper savannah'),
(1422, 283, 'embakasi east', 'lower savannah'),
(1423, 283, 'embakasi east', 'embakasi'),
(1424, 283, 'embakasi east', 'utawala'),
(1425, 283, 'embakasi east', 'mihango'),
(1426, 284, 'embakasi west', 'umoja i'),
(1427, 284, 'embakasi west', 'umoja ii'),
(1428, 284, 'embakasi west', 'mowlem'),
(1429, 284, 'embakasi west', 'kariobangi south'),
(1430, 285, 'makadara', 'makongeni'),
(1431, 285, 'makadara', 'maringo/hamza'),
(1432, 285, 'makadara', 'harambee'),
(1433, 285, 'makadara', 'viwandani'),
(1434, 286, 'kamukunji', 'pumwani'),
(1435, 286, 'kamukunji', 'eastleigh north'),
(1436, 286, 'kamukunji', 'eastleigh south'),
(1437, 286, 'kamukunji', 'airbase'),
(1438, 286, 'kamukunji', 'california'),
(1439, 287, 'starehe', 'nairobi central'),
(1440, 287, 'starehe', 'ngara'),
(1441, 287, 'starehe', 'ziwani/kariokor'),
(1442, 287, 'starehe', 'pangani'),
(1443, 287, 'starehe', 'landimawe'),
(1444, 287, 'starehe', 'nairobi south'),
(1445, 288, 'mathare', 'hospital'),
(1446, 288, 'mathare', 'mabatini'),
(1447, 288, 'mathare', 'huruma'),
(1448, 288, 'mathare', 'ngei'),
(1449, 288, 'mathare', 'mlango kubwa'),
(1450, 288, 'mathare', 'kiamaiko');

-- --------------------------------------------------------

--
-- Table structure for table `subcounties`
--

CREATE TABLE `subcounties` (
  `id` int(11) NOT NULL,
  `county_id` int(20) NOT NULL,
  `name` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Dumping data for table `subcounties`
--

INSERT INTO `subcounties` (`id`, `county_id`, `name`) VALUES
(1, 1, 'changamwe'),
(2, 1, 'jomvu'),
(3, 1, 'kisauni'),
(4, 1, 'nyali'),
(5, 1, 'likoni'),
(6, 1, 'mvita'),
(7, 2, 'msambweni'),
(8, 2, 'lungalunga'),
(9, 2, 'matuga'),
(10, 2, 'kinango'),
(11, 3, 'kilifi north'),
(12, 3, 'kilifi south'),
(13, 3, 'kaloleni'),
(14, 3, 'rabai'),
(15, 3, 'ganze'),
(16, 3, 'malindi'),
(17, 3, 'magarini'),
(18, 4, 'garsen'),
(19, 4, 'galole'),
(20, 4, 'bura'),
(21, 5, 'lamu east'),
(22, 5, 'lamu west'),
(23, 6, 'taveta'),
(24, 6, 'wundanyi'),
(25, 6, 'mwatate'),
(26, 6, 'voi'),
(27, 7, 'garissa township'),
(28, 7, 'balambala'),
(29, 7, 'lagdera'),
(30, 7, 'dadaab'),
(31, 7, 'fafi'),
(32, 7, 'ijara'),
(33, 8, 'wajir north'),
(34, 8, 'wajir east'),
(35, 8, 'tarbaj'),
(36, 8, 'wajir west'),
(37, 8, 'eldas'),
(38, 8, 'wajir south'),
(39, 9, 'mandera west'),
(40, 9, 'banissa'),
(41, 9, 'mandera north'),
(42, 9, 'mandera south'),
(43, 9, 'mandera east'),
(44, 9, 'lafey'),
(45, 10, 'moyale'),
(46, 10, 'north horr'),
(47, 10, 'saku'),
(48, 10, 'laisamis'),
(49, 11, 'isiolo north'),
(50, 11, 'isiolo south'),
(51, 12, 'igembe south'),
(52, 12, 'igembe central'),
(53, 12, 'igembe north'),
(54, 12, 'tigania west'),
(55, 12, 'tigania east'),
(56, 12, 'north imenti'),
(57, 12, 'buuri'),
(58, 12, 'central imenti'),
(59, 12, 'south imenti'),
(60, 13, 'maara'),
(61, 13, 'chuka/igambang\'om'),
(62, 13, 'tharaka'),
(63, 14, 'manyatta'),
(64, 14, 'runyenjes'),
(65, 14, 'mbeere south'),
(66, 14, 'mbeere north'),
(67, 15, 'mwingi north'),
(68, 15, 'mwingi west'),
(69, 15, 'mwingi central'),
(70, 15, 'kitui rural'),
(71, 15, 'kitui central'),
(72, 15, 'kitui east'),
(73, 15, 'kitui south'),
(74, 16, 'masinga'),
(75, 16, 'yatta'),
(76, 16, 'kangundo'),
(77, 16, 'matungulu'),
(78, 16, 'kathiani'),
(79, 16, 'mavoko'),
(80, 16, 'machakos town'),
(81, 16, 'mwala'),
(82, 17, 'mbooni'),
(83, 17, 'kilome'),
(84, 17, 'kaiti'),
(85, 17, 'makueni'),
(86, 17, 'kibwezi west'),
(87, 17, 'kibwezi east'),
(88, 18, 'kinangop'),
(89, 18, 'kipipiri'),
(90, 18, 'ol kalou'),
(91, 18, 'ol jorok'),
(92, 18, 'ndaragwa'),
(93, 19, 'tetu'),
(94, 19, 'kieni'),
(95, 19, 'mathira'),
(96, 19, 'othaya'),
(97, 19, 'mukurweini'),
(98, 19, 'nyeri town'),
(99, 20, 'mwea'),
(100, 20, 'gichugu'),
(101, 20, 'ndia'),
(102, 20, 'kirinyaga central'),
(103, 21, 'kangema'),
(104, 21, 'mathioya'),
(105, 21, 'kiharu'),
(106, 21, 'kigumo'),
(107, 21, 'maragwa'),
(108, 21, 'kandara'),
(109, 21, 'gatanga'),
(110, 22, 'gatundu south'),
(111, 22, 'gatundu north'),
(112, 22, 'juja'),
(113, 22, 'thika town'),
(114, 22, 'ruiru'),
(115, 22, 'githunguri'),
(116, 22, 'kiambu'),
(117, 22, 'kiambaa'),
(118, 22, 'kabete'),
(119, 22, 'kikuyu'),
(120, 22, 'limuru'),
(121, 22, 'lari'),
(122, 23, 'turkana north'),
(123, 23, 'turkana west'),
(124, 23, 'turkana central'),
(125, 23, 'loima'),
(126, 23, 'turkana south'),
(127, 23, 'turkana east'),
(128, 24, 'kapenguria'),
(129, 24, 'sigor'),
(130, 24, 'kacheliba'),
(131, 24, 'pokot south'),
(132, 25, 'samburu west'),
(133, 25, 'samburu north'),
(134, 25, 'samburu east'),
(135, 26, 'kwanza'),
(136, 26, 'endebess'),
(137, 26, 'saboti'),
(138, 26, 'kiminini'),
(139, 26, 'cherangany'),
(140, 27, 'soy'),
(141, 27, 'turbo'),
(142, 27, 'moiben'),
(143, 27, 'ainabkoi'),
(144, 27, 'kapseret'),
(145, 27, 'kesses'),
(146, 28, 'marakwet east'),
(147, 28, 'marakwet west'),
(148, 28, 'keiyo north'),
(149, 28, 'keiyo south'),
(150, 29, 'tinderet'),
(151, 29, 'aldai'),
(152, 29, 'nandi hills'),
(153, 29, 'chesumei'),
(154, 29, 'emgwen'),
(155, 29, 'mosop'),
(156, 30, 'tiaty'),
(157, 30, 'baringo  north'),
(158, 30, 'baringo central'),
(159, 30, 'baringo south'),
(160, 30, 'mogotio'),
(161, 30, 'eldama ravine'),
(162, 31, 'laikipia west'),
(163, 31, 'laikipia east'),
(164, 31, 'laikipia north'),
(165, 32, 'molo'),
(166, 32, 'njoro'),
(167, 32, 'naivasha'),
(168, 32, 'gilgil'),
(169, 32, 'kuresoi south'),
(170, 32, 'kuresoi north'),
(171, 32, 'subukia'),
(172, 32, 'rongai'),
(173, 32, 'bahati'),
(174, 32, 'nakuru town west'),
(175, 32, 'nakuru town east'),
(176, 33, 'kilgoris'),
(177, 33, 'emurua dikirr'),
(178, 33, 'narok north'),
(179, 33, 'narok east'),
(180, 33, 'narok south'),
(181, 33, 'narok west'),
(182, 34, 'kajiado north'),
(183, 34, 'kajiado central'),
(184, 34, 'kajiado east'),
(185, 34, 'kajiado west'),
(186, 34, 'kajiado south'),
(187, 35, 'kipkelion east'),
(188, 35, 'kipkelion west'),
(189, 35, 'ainamoi'),
(190, 35, 'bureti'),
(191, 35, 'belgut'),
(192, 35, 'sigowet/soin'),
(193, 36, 'sotik'),
(194, 36, 'chepalungu'),
(195, 36, 'bomet east'),
(196, 36, 'bomet central'),
(197, 36, 'konoin'),
(198, 37, 'lugari'),
(199, 37, 'likuyani'),
(200, 37, 'malava'),
(201, 37, 'lurambi'),
(202, 37, 'navakholo'),
(203, 37, 'mumias west'),
(204, 37, 'mumias east'),
(205, 37, 'matungu'),
(206, 37, 'butere'),
(207, 37, 'khwisero'),
(208, 37, 'shinyalu'),
(209, 37, 'ikolomani'),
(210, 38, 'vihiga'),
(211, 38, 'sabatia'),
(212, 38, 'hamisi'),
(213, 38, 'luanda'),
(214, 38, 'emuhaya'),
(215, 39, 'mt.elgon'),
(216, 39, 'sirisia'),
(217, 39, 'kabuchai'),
(218, 39, 'bumula'),
(219, 39, 'kanduyi'),
(220, 39, 'webuye east'),
(221, 39, 'webuye west'),
(222, 39, 'kimilili'),
(223, 39, 'tongaren'),
(224, 40, 'teso north'),
(225, 40, 'teso south'),
(226, 40, 'nambale'),
(227, 40, 'matayos'),
(228, 40, 'butula'),
(229, 40, 'funyula'),
(230, 40, 'budalangi'),
(231, 41, 'ugenya'),
(232, 41, 'alego usonga'),
(233, 41, 'gem'),
(234, 41, 'bondo'),
(235, 41, 'rarieda'),
(236, 42, 'kisumu east'),
(237, 42, 'kisumu west'),
(238, 42, 'kisumu central'),
(239, 42, 'seme'),
(240, 42, 'nyando'),
(241, 42, 'muhoroni'),
(242, 42, 'nyakach'),
(243, 43, 'kasipul'),
(244, 43, 'kabondo kasipul'),
(245, 43, 'karachuonyo'),
(246, 43, 'rangwe'),
(247, 43, 'homa bay town'),
(248, 43, 'ndhiwa'),
(249, 43, 'mbita'),
(250, 43, 'suba'),
(251, 44, 'rongo'),
(252, 44, 'awendo'),
(253, 44, 'suna east'),
(254, 44, 'suna west'),
(255, 44, 'uriri'),
(256, 44, 'nyatike'),
(257, 44, 'kuria west'),
(258, 44, 'kuria east'),
(259, 45, 'bonchari'),
(260, 45, 'south mugirango'),
(261, 45, 'bomachoge borabu'),
(262, 45, 'bobasi'),
(263, 45, 'bomachoge chache'),
(264, 45, 'nyaribari masaba'),
(265, 45, 'nyaribari chache'),
(266, 45, 'kitutu chache north'),
(267, 45, 'kitutu chache south'),
(268, 46, 'kitutu masaba'),
(269, 46, 'west mugirango'),
(270, 46, 'north mugirango'),
(271, 46, 'borabu'),
(272, 47, 'westlands'),
(273, 47, 'dagoretti north'),
(274, 47, 'dagoretti south'),
(275, 47, 'langata'),
(276, 47, 'kibra'),
(277, 47, 'roysambu'),
(278, 47, 'kasarani'),
(279, 47, 'ruaraka'),
(280, 47, 'embakasi south'),
(281, 47, 'embakasi north'),
(282, 47, 'embakasi central'),
(283, 47, 'embakasi east'),
(284, 47, 'embakasi west'),
(285, 47, 'makadara'),
(286, 47, 'kamukunji'),
(287, 47, 'starehe'),
(288, 47, 'mathare'),
(289, 15, 'kitui west'),
(290, 41, 'ugunja');

-- --------------------------------------------------------

--
-- Table structure for table `tasks`
--

CREATE TABLE `tasks` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `project_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `status` enum('todo','in_progress','done') NOT NULL DEFAULT 'todo',
  `priority` enum('low','medium','high') NOT NULL DEFAULT 'medium',
  `due_date` date DEFAULT NULL,
  `assigned_to` bigint(20) UNSIGNED DEFAULT NULL,
  `created_by` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tasks`
--

INSERT INTO `tasks` (`id`, `project_id`, `title`, `description`, `status`, `priority`, `due_date`, `assigned_to`, `created_by`, `created_at`, `updated_at`) VALUES
(2, 1, 'Task 1: Discovery & Requirements Gathering', 'Conduct stakeholder interviews, analyze the current site and competitors, define goals (e.g., SEO improvements, accessibility compliance), create a detailed sitemap, and document content inventory and functional requirements.', 'in_progress', 'high', '2026-01-08', 13, 10, '2025-12-26 16:52:08', '2025-12-26 16:52:08'),
(3, 1, 'Task 2: UI/UX Design', 'Develop low-fidelity wireframes, create high-fidelity mockups in Figma, incorporate firm branding (colors, typography, imagery), design responsive layouts for desktop and mobile, and iterate based on multiple client feedback rounds until approval.', 'todo', 'medium', '2026-01-13', 2, 10, '2025-12-26 16:54:08', '2025-12-26 16:54:08'),
(4, 1, 'Task 3: Frontend & Backend Development', 'Build a custom theme (WordPress or React with headless CMS like Contentful), implement page templates for practice areas, attorney bios, blog, and contact forms, ensure fast loading and mobile responsiveness.', 'todo', 'medium', '2026-01-16', 11, 10, '2025-12-26 16:55:11', '2025-12-26 16:55:11'),
(5, 1, 'Task 4: Content Migration & SEO Optimization', 'Migrate existing content to the new platform, rewrite or optimize key pages for SEO (meta tags, headings, alt text), implement schema markup for local law services, and set up redirects from old URLs to avoid 404 errors.', 'todo', 'medium', '2026-01-21', 13, 10, '2025-12-26 16:57:07', '2025-12-26 16:57:07'),
(6, 1, 'Task 5: Testing, Launch & Post-Launch Support', 'Perform cross-browser and device testing, accessibility audit (WCAG compliance), security checks, launch the site, monitor for issues in the first week, and provide client training plus 30 days of support.', 'todo', 'medium', '2026-01-26', 1, 10, '2025-12-26 16:57:45', '2025-12-26 16:57:45'),
(7, 2, 'Task 1: Planning & Scope Definition', 'Define product catalog structure (categories, variants, attributes), select payment gateways (Stripe, PayPal), outline features (wishlist, reviews, promotions), and create a prioritized backlog for agile sprints.', 'todo', 'medium', '2026-01-30', 3, 10, '2025-12-26 17:01:44', '2025-12-26 17:01:44'),
(8, 2, 'Task 2: Design Phase', 'Create mobile-first wireframes, design product pages, collection grids, and checkout flow with strong visual focus on photography, integrate brand guidelines, and prepare assets for a trendy, high-conversion aesthetic.', 'todo', 'medium', '2026-02-05', 11, 10, '2025-12-26 17:03:56', '2025-12-26 17:03:56'),
(9, 2, 'Task 3: Core Development', 'Build the storefront using Shopify custom theme or custom Next.js with e-commerce backend, implement cart functionality, user accounts, search, and filtering, ensuring performance and scalability.', 'todo', 'medium', '2026-02-10', 11, 10, '2025-12-26 17:06:24', '2025-12-26 17:06:24'),
(10, 2, 'Task 4: Third-Party Integrations', 'Connect inventory management (e.g., TradeGecko or Shopify native), email marketing (Klaviyo), analytics (Google Analytics, Facebook Pixel), shipping providers, and abandoned cart recovery tools.', 'todo', 'medium', '2026-02-16', 3, 10, '2025-12-26 17:07:31', '2025-12-26 17:07:31'),
(11, 2, 'Task 5: QA Testing, Performance Optimization & Launch', 'Conduct end-to-end testing (including payment flows), optimize images and page speed, perform load testing, execute a smooth launch with DNS updates, and monitor post-launch performance.', 'todo', 'medium', '2026-02-27', 5, 10, '2025-12-26 17:09:15', '2025-12-26 17:09:15'),
(12, 3, 'Task 1: Requirements & User Stories Workshop', 'Facilitate sessions with the client to map user journeys (coach vs. client), define features like program builder, progress tracking, video uploads, and messaging, and write detailed user stories for development.', 'todo', 'medium', '2026-03-06', 11, 10, '2025-12-26 19:38:22', '2025-12-26 19:38:22'),
(13, 3, 'Task 2: Prototyping & Design', 'Create interactive prototypes, design intuitive dashboards, workout calendars, and mobile-responsive interfaces, focusing on usability and motivational elements like progress visualizations.', 'todo', 'medium', '2026-03-11', 3, 10, '2025-12-26 19:38:56', '2025-12-26 19:38:56'),
(14, 3, 'Task 3: Backend Development', 'Set up server (Node.js/Express or Laravel), design database schema for users, programs, workouts, and progress data, implement secure authentication, and build RESTful or GraphQL APIs.', 'todo', 'medium', '2026-03-23', 13, 10, '2025-12-26 19:39:33', '2025-12-26 19:39:33'),
(15, 3, 'Task 4: Frontend Development', 'Develop the React or Vue.js interface with real-time updates (e.g., via WebSockets), integrate video playback, chart-based progress tracking, and secure file uploads for client submissions.', 'todo', 'medium', '2026-03-26', 1, 10, '2025-12-26 19:40:12', '2025-12-26 19:40:12'),
(16, 3, 'Task 5: Integration Testing, Security Audit & Deployment', 'Run comprehensive integration and user acceptance testing, conduct penetration testing and data privacy checks (GDPR compliance if needed), deploy to production, and provide onboarding training.', 'todo', 'medium', '2026-03-30', 3, 10, '2025-12-26 19:40:43', '2025-12-26 19:40:43'),
(17, 4, 'Task 1: Market Research & Messaging Strategy', 'Analyze competitors, define target audience personas, craft key messaging (hero headlines, benefits, pricing), and plan conversion goals (email capture, demo bookings).', 'in_progress', 'medium', '2026-04-06', 11, 10, '2025-12-26 19:42:41', '2025-12-27 06:53:55'),
(18, 4, 'Task 2: Design & Copywriting', 'Design visually striking hero sections, feature illustrations, testimonial layouts, and pricing tables; write persuasive copy; prepare A/B test variants for headlines and CTAs.', 'todo', 'medium', '2026-04-10', 5, 10, '2025-12-26 19:43:56', '2025-12-26 19:43:56'),
(19, 4, 'Task 3: Development', 'Build using Webflow, Next.js, or Framer with smooth animations, fast loading, and responsive design; implement forms and dynamic sections (e.g., pricing calculator if needed).', 'todo', 'medium', '2026-04-15', 13, 10, '2025-12-26 19:44:23', '2025-12-26 19:44:23'),
(20, 4, 'Task 4: Integrations', 'Connect email capture (Mailchimp or ConvertKit), live chat (Intercom), analytics tracking, and heatmapping tools; set up UTM parameters for campaign tracking.', 'todo', 'medium', '2026-04-22', 2, 10, '2025-12-26 19:44:55', '2025-12-26 19:44:55'),
(21, 4, 'Task 5: Final Revisions, Speed Optimization & Handoff', 'Incorporate final client feedback, optimize Core Web Vitals, test forms and links, and hand off assets with documentation and CMS training if applicable.', 'todo', 'medium', '2026-04-30', 3, 10, '2025-12-26 19:45:22', '2025-12-26 19:45:22'),
(22, 5, 'Task 1: Data Analysis & Requirements Gathering', 'Review existing data sources (APIs, databases, spreadsheets), identify key KPIs (on-time delivery, costs, utilization), and define user roles and reporting needs.', 'todo', 'high', '2026-05-11', 13, 10, '2025-12-26 19:45:54', '2025-12-27 06:53:19'),
(23, 5, 'Task 2: UI/UX Design', 'Design clean, data-dense dashboard layouts with filters, interactive charts, tables, and role-based views; ensure intuitive navigation and accessibility.', 'todo', 'medium', '2026-05-15', 5, 10, '2025-12-26 19:46:36', '2025-12-26 19:46:36'),
(24, 5, 'Task 3: Backend API Development', 'Build secure APIs to aggregate and process data, implement authentication (SSO if needed), caching for performance, and scheduled data refresh jobs.', 'todo', 'medium', '2026-05-22', 5, 10, '2025-12-26 19:47:12', '2025-12-26 19:47:12'),
(25, 5, 'Task 4: Frontend Development', 'Create responsive React dashboard using charting libraries (Chart.js, Recharts), implement real-time updates where needed, data export features, and advanced filtering.', 'todo', 'low', '2026-05-25', 1, 10, '2025-12-26 19:47:41', '2025-12-27 06:52:06'),
(26, 5, 'Task 5: User Acceptance Testing, Training & Go-Live', 'Conduct thorough UAT with client stakeholders, fix issues, provide user training sessions and documentation, deploy securely, and offer initial support during rollout.', 'in_progress', 'high', '2026-05-29', 11, 10, '2025-12-26 19:48:14', '2025-12-27 06:54:16');

-- --------------------------------------------------------

--
-- Table structure for table `task_comments`
--

CREATE TABLE `task_comments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `task_id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `comment` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `task_comments`
--

INSERT INTO `task_comments` (`id`, `task_id`, `user_id`, `comment`, `created_at`, `updated_at`) VALUES
(3, 2, 10, 'This specific task is ongoing', '2025-12-27 06:51:06', '2025-12-27 06:51:06');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `user_id` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `bio` longtext DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `profile_picture`, `user_id`, `phone`, `bio`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Mkuu', NULL, NULL, NULL, NULL, 'mkuu254@gmail.com', NULL, '$2y$12$e8L0LnThFFciP8ROqDtA4OSn/XCOFpkWdYsW3uPFgxWqRx2OaGj56', NULL, '2025-10-24 09:47:22', '2025-10-24 09:47:22'),
(2, 'Mkuu 255', NULL, NULL, NULL, NULL, 'mkuu255@gmail.com', NULL, '$2y$12$EFkwaPVr1ki78evYC0subOomvVvChzF2azm3GidCpf8wgBdj4frC2', NULL, '2025-10-24 09:49:02', '2025-10-24 09:49:02'),
(3, 'Moriso', NULL, NULL, '0700422690', 'I am a fullstack developer based in Nairobi', 'moriso254@gmail.com', NULL, '$2y$12$kY7Sk9Lw59Np0f7F4HYovuIJ7kfYX1/87NCUfveY5zSRW7cjyvd1S', NULL, '2025-10-24 10:03:59', '2025-11-23 10:50:47'),
(4, 'Kabwela Dev', NULL, NULL, '0710555999', 'Am a politician based in Mombasa', 'kabwela254@gmail.com', NULL, '$2y$12$BAtrUx0YqnV4Hi1HtwNQjeF0RsaaimEOVRcSqGCniQ1.aRo.JPl3S', NULL, '2025-11-23 08:25:49', '2025-12-08 06:08:41'),
(5, 'Juma', NULL, NULL, NULL, NULL, 'juma@gmail.com', NULL, '$2y$12$fAtW1iZ7lPvj93xj5NwGX.NwAkvm3vYiPhpuveennUl3xMrJOGjwW', NULL, '2025-11-23 11:32:36', '2025-11-23 11:32:36'),
(6, 'Fiona', NULL, NULL, '834767289', 'Fiona is a humble lady', 'fiona@gmail.com', NULL, '$2y$12$UutUi9vx2XJGLkiY1gB2mu0RiRauCSOMaCN8H7RH.ysTup8v55KLq', NULL, '2025-11-23 11:33:04', '2025-11-23 16:29:45'),
(7, 'Super Admin', NULL, NULL, NULL, NULL, 'admin@myapp.com', NULL, '$2y$12$JVHFkCGltp2DiGrFffDCLOrfVhQuqLBD3MIHH0JJo9qAbJ20t0gJ6', NULL, '2025-11-23 20:19:19', '2025-11-23 20:19:19'),
(9, 'Admin', NULL, NULL, NULL, NULL, 'admin@gmail.com', NULL, '$2y$12$9V74Zwp0ICTte4w5t24I..F.RwBbQ3.tUFJOusr.RvworkbEKkY/S', NULL, '2025-11-23 20:24:35', '2025-11-23 20:24:35'),
(10, 'Sango', '0eBfcSVdIiPqhBsukKI3pwK8sxHUmtSOdjI4f8iE.png', NULL, '0712345678', 'Sango is a', 'sango@gmail.com', NULL, '$2y$12$n.qUAVy0VGx/RKHfULZM/eYXg/uu3Ni/dlwi6Z/MCkU2V4/4jYZvC', NULL, '2025-11-28 10:30:01', '2026-01-12 22:54:28'),
(11, 'Njeri', NULL, NULL, NULL, NULL, 'njeri@gmail.com', NULL, '$2y$12$gto3WMdVtOSr08ABKLTg8.Yf3WNPbr60WsI2mrOklpdTgvorD2SbK', NULL, '2025-12-06 17:12:42', '2025-12-06 17:12:42'),
(12, 'Wamuthende', NULL, '12', NULL, NULL, 'wamuthende@gmail.com', NULL, '$2y$12$90TRroN.wUATKQ38B6iKZOWC98.Rdg5foLV59ke69N0oB4.TJSEFm', NULL, '2025-12-06 19:11:09', '2025-12-06 19:11:09'),
(13, 'Kimani', NULL, '12', NULL, NULL, 'kimani@gmail.com', NULL, '$2y$12$G8D8WQpvEaRLYCZrDsv47.3ptO/BJRKFBvxq4SuZj7OEZ2MN03/Gi', NULL, '2025-12-06 20:50:54', '2025-12-06 20:50:54'),
(14, 'Mteja', NULL, '14', NULL, NULL, 'mteja@gmail.com', NULL, '$2y$12$grDVUdhj/ZsInLG7n3iI8OISlScUkSBKPi40W3M7kwv9k3z.MEVBS', NULL, '2026-01-13 00:13:50', '2026-01-13 00:13:50'),
(15, 'Customer', NULL, '15', NULL, NULL, 'customer@gmail.com', NULL, '$2y$12$GgTbIxDUOQvZhyzoiK5NjOk5z3ziKxyvJ0kIhI7dQ3Szs/ICvx89i', NULL, '2026-01-14 09:25:03', '2026-01-14 09:25:03'),
(16, 'Customer2', NULL, '16', NULL, NULL, 'customer2@gmail.com', NULL, '$2y$12$TqB5pVNWVrXSEkd7r717J.c9hRG7NEWjZehGxuSoJ6Ua6WJMovMr2', NULL, '2026-01-14 09:52:47', '2026-01-14 09:52:48'),
(17, 'Customer3', NULL, '17', NULL, NULL, 'customer3@gmail.com', NULL, '$2y$12$OZZcIekF.9pY1qvzMo8CquUHpVJ53wOc//RaoZGHdSb69KouLlQ8i', NULL, '2026-01-14 22:32:23', '2026-01-14 22:32:24'),
(18, 'Employer3', NULL, '18', NULL, NULL, 'employer3@gmail.com', NULL, '$2y$12$FV8gaaJndFujnF5zeIwAwuUdKiucvpuWJ5pbifCk1lbj1IT1G0vU2', NULL, '2026-01-14 22:33:10', '2026-01-14 22:33:10'),
(19, 'Employer', '3BibwHHviC5sXt6GtKYyY74HExgLhlNDUjj4E0ht.jpg', '19', NULL, NULL, 'employer@gmail.com', NULL, '$2y$12$A1U6Vs05vVGkqjZUaQJnceRNwrLWRGHPifHctmUOE1JozmNCtd24q', NULL, '2026-01-15 22:20:23', '2026-01-16 11:16:21');

-- --------------------------------------------------------

--
-- Table structure for table `wards`
--

CREATE TABLE `wards` (
  `id` int(11) NOT NULL,
  `county_id` varchar(255) DEFAULT NULL,
  `ward` varchar(150) NOT NULL,
  `subcounty_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `wards`
--

INSERT INTO `wards` (`id`, `county_id`, `ward`, `subcounty_id`) VALUES
(1, '1', 'port reitz', 1),
(2, '1', 'kipevu', 1),
(3, '1', 'airport', 1),
(4, '1', 'changamwe', 1),
(5, '1', 'chaani', 1),
(6, '1', 'jomvu kuu', 2),
(7, '1', 'miritini', 2),
(8, '1', 'mikindani', 2),
(9, '1', 'mjambere', 3),
(10, '1', 'junda', 3),
(11, '1', 'bamburi', 3),
(12, '1', 'mwakirunge', 3),
(13, '1', 'mtopanga', 3),
(14, '1', 'magogoni', 3),
(15, '1', 'shanzu', 3),
(16, '1', 'frere town', 4),
(17, '1', 'ziwa la ng\'ombe', 4),
(18, '1', 'mkomani', 4),
(19, '1', 'kongowea', 4),
(20, '1', 'kadzandani', 4),
(21, '1', 'mtongwe', 5),
(22, '1', 'shika adabu', 5),
(23, '1', 'bofu', 5),
(24, '1', 'likoni', 5),
(25, '1', 'timbwani', 5),
(26, '1', 'mji wa kale/makadara', 6),
(27, '1', 'tudor', 6),
(28, '1', 'tononoka', 6),
(29, '1', '', 6),
(30, '1', 'majengo', 6),
(31, '2', 'gombatobongwe', 7),
(32, '2', 'ukunda', 7),
(33, '2', 'kinondo', 7),
(34, '2', 'ramisi', 7),
(35, '2', 'pongwekikoneni', 8),
(36, '2', 'dzombo', 8),
(37, '2', 'mwereni', 8),
(38, '2', 'vanga', 8),
(39, '2', 'tsimba golini', 9),
(40, '2', 'waa', 9),
(41, '2', 'tiwi', 9),
(42, '2', 'kubo south', 9),
(43, '2', 'mkongani', 9),
(44, '2', 'nadavaya', 10),
(45, '2', 'puma', 10),
(46, '2', 'kinango', 10),
(47, '2', 'mackinnon-road', 10),
(48, '2', 'chengoni/samburu', 10),
(49, '2', 'mwavumbo', 10),
(50, '2', 'kasemeni', 10),
(51, '3', 'tezo', 11),
(52, '3', 'sokoni', 11),
(53, '3', 'kibarani', 11),
(54, '3', 'dabaso', 11),
(55, '3', 'matsangoni', 11),
(56, '3', 'watamu', 11),
(57, '3', 'mnarani', 11),
(58, '3', 'junju', 12),
(59, '3', 'mwarakaya', 12),
(60, '3', 'shimo la tewa', 12),
(61, '3', 'chasimba', 12),
(62, '3', 'mtepeni', 12),
(63, '3', 'mariakani', 13),
(64, '3', 'kayafungo', 13),
(65, '3', 'kaloleni', 13),
(66, '3', 'mwanamwinga', 13),
(67, '3', 'mwawesa', 14),
(68, '3', 'ruruma', 14),
(69, '3', 'kambe/ribe', 14),
(70, '3', 'rabai/kisurutini', 14),
(71, '3', 'ganze', 15),
(72, '3', 'bamba', 15),
(73, '3', 'jaribuni', 15),
(74, '3', 'sokoke', 15),
(75, '3', 'jilore', 16),
(76, '3', 'kakuyuni', 16),
(77, '3', 'ganda', 16),
(78, '3', 'malindi town', 16),
(79, '3', 'shella', 16),
(80, '3', 'marafa', 17),
(81, '3', 'magarini', 17),
(82, '3', 'gongoni', 17),
(83, '3', 'adu', 17),
(84, '3', 'garashi', 17),
(85, '3', 'sabaki', 17),
(86, '4', 'kipini east', 18),
(87, '4', 'garsen south', 18),
(88, '4', 'kipini west', 18),
(89, '4', 'garsen central', 18),
(90, '4', 'garsen west', 18),
(91, '4', 'garsen north', 18),
(92, '4', 'kinakomba', 19),
(93, '4', 'mikinduni', 19),
(94, '4', 'chewani', 19),
(95, '4', 'wayu', 19),
(96, '4', 'chewele', 20),
(97, '4', 'bura', 20),
(98, '4', 'bangale', 20),
(99, '4', 'sala', 20),
(100, '4', 'madogo', 20),
(101, '5', 'faza', 21),
(102, '5', 'kiunga', 21),
(103, '5', 'basuba', 21),
(104, '5', 'shella', 22),
(105, '5', 'mkomani', 22),
(106, '5', 'hindi', 22),
(107, '5', 'mkunumbi', 22),
(108, '5', 'hongwe', 22),
(109, '5', 'witu', 22),
(110, '5', 'bahari', 22),
(111, '6', 'chala', 23),
(112, '6', 'mahoo', 23),
(113, '6', 'bomeni', 23),
(114, '6', 'mboghoni', 23),
(115, '6', 'mata', 23),
(116, '6', 'wundanyi/mbale', 24),
(117, '6', 'werugha', 24),
(118, '6', 'wumingu/kishushe', 24),
(119, '6', 'mwanda/mgange', 24),
(120, '6', 'rong\'e', 25),
(121, '6', 'mwatate', 25),
(122, '6', 'bura', 25),
(123, '6', 'chawia', 25),
(124, '6', 'wusi/kishamba', 25),
(125, '6', 'mbololo', 26),
(126, '6', 'sagalla', 26),
(127, '6', 'kaloleni', 26),
(128, '6', 'marungu', 26),
(129, '6', 'kasigau', 26),
(130, '6', 'ngolia', 26),
(131, '7', 'waberi', 27),
(132, '7', 'galbet', 27),
(133, '7', 'township', 27),
(134, '7', 'iftin', 27),
(135, '7', 'balambala', 28),
(136, '7', 'danyere', 28),
(137, '7', 'jara jara', 28),
(138, '7', 'saka', 28),
(139, '7', 'sankuri', 28),
(140, '7', 'modogashe', 29),
(141, '7', 'benane', 29),
(142, '7', 'goreale', 29),
(143, '7', 'maalimin', 29),
(144, '7', 'sabena', 29),
(145, '7', 'baraki', 29),
(146, '7', 'dertu', 30),
(147, '7', 'dadaab', 30),
(148, '7', 'labasigale', 30),
(149, '7', 'damajale', 30),
(150, '7', 'liboi', 30),
(151, '7', 'abakaile', 30),
(152, '7', 'bura', 31),
(153, '7', 'dekaharia', 31),
(154, '7', 'jarajila', 31),
(155, '7', 'fafi', 31),
(156, '7', 'nanighi', 31),
(157, '7', 'hulugho', 32),
(158, '7', 'sangailu', 32),
(159, '7', 'ijara', 32),
(160, '7', 'masalani', 32),
(161, '8', 'gurar', 33),
(162, '8', 'bute', 33),
(163, '8', 'korondile', 33),
(164, '8', 'malkagufu', 33),
(165, '8', 'batalu', 33),
(166, '8', 'danaba', 33),
(167, '8', 'godoma', 33),
(168, '8', 'wagberi', 34),
(169, '8', 'township', 34),
(170, '8', 'barwago', 34),
(171, '8', 'khorof/harar', 34),
(172, '8', 'elben', 35),
(173, '8', 'sarman', 35),
(174, '8', 'tarbaj', 35),
(175, '8', 'wargadud', 35),
(176, '8', 'arbajahan', 36),
(177, '8', 'hadado/athibohol', 36),
(178, '8', 'ademasajide', 36),
(179, '8', 'wagalla/ganyure', 36),
(180, '8', 'eldas', 37),
(181, '8', 'della', 37),
(182, '8', 'lakoley south/basir', 37),
(183, '8', 'elnur/tula tula', 37),
(184, '8', 'benane', 38),
(185, '8', 'burder', 38),
(186, '8', 'dadaja bulla', 38),
(187, '8', 'habasswein', 38),
(188, '8', 'lagboghol south', 38),
(189, '8', 'ibrahim ure', 38),
(190, '8', 'diif', 38),
(191, '9', 'takaba south', 39),
(192, '9', 'takaba', 39),
(193, '9', 'lag sure', 39),
(194, '9', 'dandu', 39),
(195, '9', 'gither', 39),
(196, '9', 'banissa', 40),
(197, '9', 'derkhale', 40),
(198, '9', 'guba', 40),
(199, '9', 'malkamari', 40),
(200, '9', 'kiliwehiri', 40),
(201, '9', 'ashabito', 41),
(202, '9', 'guticha', 41),
(203, '9', 'morothile', 41),
(204, '9', 'rhamu', 41),
(205, '9', 'rhamu-dimtu', 41),
(206, '9', 'wargudud', 42),
(207, '9', 'kutulo', 42),
(208, '9', 'elwak south', 42),
(209, '9', 'elwak north', 42),
(210, '9', 'shimbir fatuma', 42),
(211, '9', 'arabia', 43),
(212, '9', 'bulla mpya', 43),
(213, '9', 'khalalio', 43),
(214, '9', 'neboi', 43),
(215, '9', 'township', 43),
(216, '9', 'libehia', 44),
(217, '9', 'fino', 44),
(218, '9', 'lafey', 44),
(219, '9', 'warankara', 44),
(220, '9', 'alungo gof', 44),
(221, '10', 'butiye', 45),
(222, '10', 'sololo', 45),
(223, '10', 'heilu-manyatta', 45),
(224, '10', 'golbo', 45),
(225, '10', 'moyale township', 45),
(226, '10', 'uran', 45),
(227, '10', 'obbu', 45),
(228, '10', 'illeret', 46),
(229, '10', 'north horr', 46),
(230, '10', 'dukana', 46),
(231, '10', 'maikona', 46),
(232, '10', 'turbi', 46),
(233, '10', 'sagante/jaldesa', 47),
(234, '10', 'karare', 47),
(235, '10', 'marsabit central', 47),
(236, '10', 'loiyangalani', 48),
(237, '10', 'kargi/south horr', 48),
(238, '10', 'korr/ngurunit', 48),
(239, '10', 'log logo', 48),
(240, '10', 'laisamis', 48),
(241, '11', 'wabera', 49),
(242, '11', 'bulla pesa', 49),
(243, '11', 'chari', 49),
(244, '11', 'cherab', 49),
(245, '11', 'ngare mara', 49),
(246, '11', 'burat', 49),
(247, '11', 'oldonyiro', 49),
(248, '11', 'garbatulla', 50),
(249, '11', 'kinna', 50),
(250, '11', 'sericho', 50),
(251, '12', 'maua', 51),
(252, '12', 'kiegoi/antubochiu', 51),
(253, '12', 'athiru gaiti', 51),
(254, '12', 'akachiu', 51),
(255, '12', 'kanuni', 51),
(256, '12', 'akirang\'ondu', 52),
(257, '12', 'athiru ruujine', 52),
(258, '12', 'igembe east', 52),
(259, '12', 'njia', 52),
(260, '12', 'kangeta', 52),
(261, '12', 'antuambui', 53),
(262, '12', 'ntunene', 53),
(263, '12', 'antubetwe kiongo', 53),
(264, '12', 'naathu', 53),
(265, '12', 'amwathi', 53),
(266, '12', 'athwana', 54),
(267, '12', 'akithii', 54),
(268, '12', 'kianjai', 54),
(269, '12', 'nkomo', 54),
(270, '12', 'mbeu', 54),
(271, '12', 'thangatha', 55),
(272, '12', 'mikinduri', 55),
(273, '12', 'kiguchwa', 55),
(274, '12', 'muthara', 55),
(275, '12', 'karama', 55),
(276, '12', 'municipality', 56),
(277, '12', 'ntima east', 56),
(278, '12', 'ntima west', 56),
(279, '12', 'nyaki west', 56),
(280, '12', 'nyaki east', 56),
(281, '12', 'timau', 57),
(282, '12', 'kisima', 57),
(283, '12', 'kiirua/naari', 57),
(284, '12', 'ruiri/rwarera', 57),
(285, '12', 'kibirichia', 57),
(286, '12', 'mwanganthia', 58),
(287, '12', 'abothuguchi central', 58),
(288, '12', 'abothuguchi west', 58),
(289, '12', 'kiagu', 58),
(290, '12', 'mitunguu', 59),
(291, '12', 'igoji east', 59),
(292, '12', 'igoji west', 59),
(293, '12', 'abogeta east', 59),
(294, '12', 'abogeta west', 59),
(295, '12', 'nkuene', 59),
(296, '13', 'mitheru', 60),
(297, '13', 'muthambi', 60),
(298, '13', 'mwimbi', 60),
(299, '13', 'ganga', 60),
(300, '13', 'chogoria', 60),
(301, '13', 'mariani', 61),
(302, '13', 'karingani', 61),
(303, '13', 'magumoni', 61),
(304, '13', 'mugwe', 61),
(305, '13', 'igambang\'ombe', 61),
(306, '13', 'gatunga', 62),
(307, '13', 'mukothima', 62),
(308, '13', 'nkondi', 62),
(309, '13', 'chiakariga', 62),
(310, '13', 'marimanti', 62),
(311, '14', 'ruguru/ngandori', 63),
(312, '14', 'kithimu', 63),
(313, '14', 'nginda', 63),
(314, '14', 'mbeti north', 63),
(315, '14', 'kirimari', 63),
(316, '14', 'gaturi south', 63),
(317, '14', 'gaturi north', 64),
(318, '14', 'kagaari south', 64),
(319, '14', 'central  ward', 64),
(320, '14', 'kagaari north', 64),
(321, '14', 'kyeni north', 64),
(322, '14', 'kyeni south', 64),
(323, '14', 'mwea', 65),
(324, '14', 'makima', 65),
(325, '14', 'mbeti south', 65),
(326, '14', 'mavuria', 65),
(327, '14', 'kiambere', 65),
(328, '14', 'nthawa', 66),
(329, '14', 'muminji', 66),
(330, '14', 'evurore', 66),
(331, '15', 'ngomeni', 67),
(332, '15', 'kyuso', 67),
(333, '15', 'mumoni', 67),
(334, '15', 'tseikuru', 67),
(335, '15', 'tharaka', 67),
(336, '15', 'kyome/thaana', 68),
(337, '15', 'nguutani', 68),
(338, '15', 'migwani', 68),
(339, '15', 'kiomo/kyethani', 68),
(340, '15', 'central', 69),
(341, '15', 'kivou', 69),
(342, '15', 'nguni', 69),
(343, '15', 'nuu', 69),
(344, '15', 'mui', 69),
(345, '15', 'waita', 69),
(346, '15', 'mutonguni', 289),
(347, '15', 'kauwi', 289),
(348, '15', 'matinyani', 289),
(349, '15', 'kwa mutonga/kithumula', 289),
(350, '15', 'kisasi', 70),
(351, '15', 'mbitini', 70),
(352, '15', 'kwavonza/yatta', 70),
(353, '15', 'kanyangi', 70),
(354, '15', 'miambani', 71),
(355, '15', 'township', 71),
(356, '15', 'kyangwithya west', 71),
(357, '15', 'mulango', 71),
(358, '15', 'kyangwithya east', 71),
(359, '15', 'zombe/mwitika', 72),
(360, '15', 'chuluni', 72),
(361, '15', 'nzambani', 72),
(362, '15', 'voo/kyamatu', 72),
(363, '15', 'endau/malalani', 72),
(364, '15', 'mutito/kaliku', 72),
(365, '15', 'ikanga/kyatune', 73),
(366, '15', 'mutomo', 73),
(367, '15', 'mutha', 73),
(368, '15', 'ikutha', 73),
(369, '15', 'kanziko', 73),
(370, '15', 'athi', 73),
(371, '16', 'kivaa', 74),
(372, '16', 'masinga central', 74),
(373, '16', 'ekalakala', 74),
(374, '16', 'muthesya', 74),
(375, '16', 'ndithini', 74),
(376, '16', 'ndalani', 75),
(377, '16', 'matuu', 75),
(378, '16', 'kithimani', 75),
(379, '16', 'ikombe', 75),
(380, '16', 'katangi', 75),
(381, '16', 'kangundo north', 76),
(382, '16', 'kangundo central', 76),
(383, '16', 'kangundo east', 76),
(384, '16', 'kangundo west', 76),
(385, '16', 'tala', 77),
(386, '16', 'matungulu north', 77),
(387, '16', 'matungulu east', 77),
(388, '16', 'matungulu west', 77),
(389, '16', 'kyeleni', 77),
(390, '16', 'mitaboni', 78),
(391, '16', 'kathiani central', 78),
(392, '16', 'upper kaewa/iveti', 78),
(393, '16', 'lower kaewa/kaani', 78),
(394, '16', 'athi river', 79),
(395, '16', 'kinanie', 79),
(396, '16', 'muthwani', 79),
(397, '16', 'syokimau/mulolongo', 79),
(398, '16', 'kalama', 80),
(399, '16', 'mua', 80),
(400, '16', 'mutituni', 80),
(401, '16', 'machakos central', 80),
(402, '16', 'mumbuni north', 80),
(403, '16', 'muvuti/kiima-kimwe', 80),
(404, '16', 'kola', 80),
(405, '16', 'mbiuni', 81),
(406, '16', 'makutano/ mwala', 81),
(407, '16', 'masii', 81),
(408, '16', 'muthetheni', 81),
(409, '16', 'wamunyu', 81),
(410, '16', 'kibauni', 81),
(411, '17', 'tulimani', 82),
(412, '17', 'mbooni', 82),
(413, '17', 'kithungo/kitundu', 82),
(414, '17', 'kisau/kiteta', 82),
(415, '17', 'waia/kako', 82),
(416, '17', 'kalawa', 82),
(417, '17', 'kasikeu', 83),
(418, '17', 'mukaa', 83),
(419, '17', 'kiima kiu/kalanzoni', 83),
(420, '17', 'ukia', 84),
(421, '17', 'kee', 84),
(422, '17', 'kilungu', 84),
(423, '17', 'ilima', 84),
(424, '17', 'wote', 85),
(425, '17', 'muvau/kikuumini', 85),
(426, '17', 'mavindini', 85),
(427, '17', 'kitise/kithuki', 85),
(428, '17', 'kathonzweni', 85),
(429, '17', 'nzaui/kilili/kalamba', 85),
(430, '17', 'mbitini', 85),
(431, '17', 'makindu', 86),
(432, '17', 'nguumo', 86),
(433, '17', 'kikumbulyu north', 86),
(434, '17', 'kikumbulyu south', 86),
(435, '17', 'nguu/masumba', 86),
(436, '17', 'emali/mulala', 86),
(437, '17', 'masongaleni', 87),
(438, '17', 'mtito andei', 87),
(439, '17', 'thange', 87),
(440, '17', 'ivingoni/nzambani', 87),
(441, '18', 'engineer', 88),
(442, '18', 'gathara', 88),
(443, '18', 'north kinangop', 88),
(444, '18', 'murungaru', 88),
(445, '18', 'njabini\\kiburu', 88),
(446, '18', 'nyakio', 88),
(447, '18', 'githabai', 88),
(448, '18', 'magumu', 88),
(449, '18', 'wanjohi', 89),
(450, '18', 'kipipiri', 89),
(451, '18', 'geta', 89),
(452, '18', 'githioro', 89),
(453, '18', 'karau', 90),
(454, '18', 'kanjuiri ridge', 90),
(455, '18', 'mirangine', 90),
(456, '18', 'kaimbaga', 90),
(457, '18', 'rurii', 90),
(458, '18', 'gathanji', 91),
(459, '18', 'gatimu', 91),
(460, '18', 'weru', 91),
(461, '18', 'charagita', 91),
(462, '18', 'leshau pondo', 92),
(463, '18', 'kiriita', 92),
(464, '18', 'central', 92),
(465, '18', 'shamata', 92),
(466, '19', 'dedan kimanthi', 93),
(467, '19', 'wamagana', 93),
(468, '19', 'aguthi/gaaki', 93),
(469, '19', 'mweiga', 94),
(470, '19', 'naromoru kiamathaga', 94),
(471, '19', 'mwiyogo/endarasha', 94),
(472, '19', 'mugunda', 94),
(473, '19', 'gatarakwa', 94),
(474, '19', 'thegu river', 94),
(475, '19', 'kabaru', 94),
(476, '19', 'gakawa', 94),
(477, '19', 'ruguru', 95),
(478, '19', 'magutu', 95),
(479, '19', 'iriaini', 95),
(480, '19', 'konyu', 95),
(481, '19', 'kirimukuyu', 95),
(482, '19', 'karatina town', 95),
(483, '19', 'mahiga', 96),
(484, '19', 'iria-ini', 96),
(485, '19', 'chinga', 96),
(486, '19', 'karima', 96),
(487, '19', 'gikondi', 97),
(488, '19', 'rugi', 97),
(489, '19', 'mukurwe-ini west', 97),
(490, '19', 'mukurwe-ini central', 97),
(491, '19', 'kiganjo/mathari', 98),
(492, '19', 'rware', 98),
(493, '19', 'gatitu/muruguru', 98),
(494, '19', 'ruring\'u', 98),
(495, '19', 'kamakwa/mukaro', 98),
(496, '20', 'mutithi', 99),
(497, '20', 'kangai', 99),
(498, '20', 'thiba', 99),
(499, '20', 'wamumu', 99),
(500, '20', 'nyangati', 99),
(501, '20', 'murinduko', 99),
(502, '20', 'gathigiriri', 99),
(503, '20', 'tebere', 99),
(504, '20', 'kabare', 100),
(505, '20', 'baragwi', 100),
(506, '20', 'njukiini', 100),
(507, '20', 'ngariama', 100),
(508, '20', 'karumandi', 100),
(509, '20', 'mukure', 101),
(510, '20', 'kiine', 101),
(511, '20', 'kariti', 101),
(512, '20', 'mutira', 102),
(513, '20', 'kanyeki-ini', 102),
(514, '20', 'kerugoya', 102),
(515, '20', 'inoi', 102),
(516, '21', 'kanyenyaini', 103),
(517, '21', 'muguru', 103),
(518, '21', 'rwathia', 103),
(519, '21', 'gitugi', 104),
(520, '21', 'kiru', 104),
(521, '21', 'kamacharia', 104),
(522, '21', 'wangu', 105),
(523, '21', 'mugoiri', 105),
(524, '21', 'mbiri', 105),
(525, '21', 'township', 105),
(526, '21', 'murarandia', 105),
(527, '21', 'gaturi', 105),
(528, '21', 'kahumbu', 106),
(529, '21', 'muthithi', 106),
(530, '21', 'kigumo', 106),
(531, '21', 'kangari', 106),
(532, '21', 'kinyona', 106),
(533, '21', 'kimorori/wempa', 107),
(534, '21', 'makuyu', 107),
(535, '21', 'kambiti', 107),
(536, '21', 'kamahuha', 107),
(537, '21', 'ichagaki', 107),
(538, '21', 'nginda', 107),
(539, '21', 'ng\'araria', 108),
(540, '21', 'muruka', 108),
(541, '21', 'kagundu-ini', 108),
(542, '21', 'gaichanjiru', 108),
(543, '21', 'ithiru', 108),
(544, '21', 'ruchu', 108),
(545, '21', 'ithanga', 109),
(546, '21', 'kakuzi/mitubiri', 109),
(547, '21', 'mugumo-ini', 109),
(548, '21', 'kihumbu-ini', 109),
(549, '21', 'gatanga', 109),
(550, '21', 'kariara', 109),
(551, '22', 'kiamwangi', 110),
(552, '22', 'kiganjo', 110),
(553, '22', 'ndarugu', 110),
(554, '22', 'ngenda', 110),
(555, '22', 'gituamba', 111),
(556, '22', 'githobokoni', 111),
(557, '22', 'chania', 111),
(558, '22', 'mang\'u', 111),
(559, '22', 'murera', 112),
(560, '22', 'theta', 112),
(561, '22', 'juja', 112),
(562, '22', 'witeithie', 112),
(563, '22', 'kalimoni', 112),
(564, '22', 'township', 113),
(565, '22', 'kamenu', 113),
(566, '22', 'hospital', 113),
(567, '22', 'gatuanyaga', 113),
(568, '22', 'ngoliba', 113),
(569, '22', 'gitothua', 114),
(570, '22', 'biashara', 114),
(571, '22', 'gatongora', 114),
(572, '22', 'kahawa sukari', 114),
(573, '22', 'kahawa wendani', 114),
(574, '22', 'kiuu', 114),
(575, '22', 'mwiki', 114),
(576, '22', 'mwihoko', 114),
(577, '22', 'githunguri', 115),
(578, '22', 'githiga', 115),
(579, '22', 'ikinu', 115),
(580, '22', 'ngewa', 115),
(581, '22', 'komothai', 115),
(582, '22', 'ting\'ang\'a', 116),
(583, '22', 'ndumberi', 116),
(584, '22', 'riabai', 116),
(585, '22', 'township', 116),
(586, '22', 'cianda', 117),
(587, '22', 'karuri', 117),
(588, '22', 'ndenderu', 117),
(589, '22', 'muchatha', 117),
(590, '22', 'kihara', 117),
(591, '22', 'gitaru', 118),
(592, '22', 'muguga', 118),
(593, '22', 'nyadhuna', 118),
(594, '22', 'kabete', 118),
(595, '22', 'uthiru', 118),
(596, '22', 'karai', 119),
(597, '22', 'nachu', 119),
(598, '22', 'sigona', 119),
(599, '22', 'kikuyu', 119),
(600, '22', 'kinoo', 119),
(601, '22', 'bibirioni', 120),
(602, '22', 'limuru central', 120),
(603, '22', 'ndeiya', 120),
(604, '22', 'limuru east', 120),
(605, '22', 'ngecha tigoni', 120),
(606, '22', 'kinale', 121),
(607, '22', 'kijabe', 121),
(608, '22', 'nyanduma', 121),
(609, '22', 'kamburu', 121),
(610, '22', 'lari/kirenga', 121),
(611, '23', 'kaeris', 122),
(612, '23', 'lake zone', 122),
(613, '23', 'lapur', 122),
(614, '23', 'kaaleng/kaikor', 122),
(615, '23', 'kibish', 122),
(616, '23', 'nakalale', 122),
(617, '23', 'kakuma', 123),
(618, '23', 'lopur', 123),
(619, '23', 'letea', 123),
(620, '23', 'songot', 123),
(621, '23', 'kalobeyei', 123),
(622, '23', 'lokichoggio', 123),
(623, '23', 'nanaam', 123),
(624, '23', 'kerio delta', 124),
(625, '23', 'kang\'atotha', 124),
(626, '23', 'kalokol', 124),
(627, '23', 'lodwar township', 124),
(628, '23', 'kanamkemer', 124),
(629, '23', 'kotaruk/lobei', 125),
(630, '23', 'turkwel', 125),
(631, '23', 'loima', 125),
(632, '23', 'lokiriama/lorengippi', 125),
(633, '23', 'kaputir', 126),
(634, '23', 'katilu', 126),
(635, '23', 'lobokat', 126),
(636, '23', 'kalapata', 126),
(637, '23', 'lokichar', 126),
(638, '23', 'kapedo/napeitom', 127),
(639, '23', 'katilia', 127),
(640, '23', 'lokori/kochodin', 127),
(641, '24', 'riwo', 128),
(642, '24', 'kapenguria', 128),
(643, '24', 'mnagei', 128),
(644, '24', 'siyoi', 128),
(645, '24', 'endugh', 128),
(646, '24', 'sook', 128),
(647, '24', 'sekerr', 129),
(648, '24', 'masool', 129),
(649, '24', 'lomut', 129),
(650, '24', 'weiwei', 129),
(651, '24', 'suam', 130),
(652, '24', 'kodich', 130),
(653, '24', 'kapckok', 130),
(654, '24', 'kasei', 130),
(655, '24', 'kiwawa', 130),
(656, '24', 'alale', 130),
(657, '24', 'chepareria', 131),
(658, '24', 'batei', 131),
(659, '24', 'lelan', 131),
(660, '24', 'tapach', 131),
(661, '25', 'lodokejek', 132),
(662, '25', 'suguta marmar', 132),
(663, '25', 'maralal', 132),
(664, '25', 'loosuk', 132),
(665, '25', 'poro', 132),
(666, '25', 'el-barta', 133),
(667, '25', 'nachola', 133),
(668, '25', 'ndoto', 133),
(669, '25', 'nyiro', 133),
(670, '25', 'angata nanyokie', 133),
(671, '25', 'baawa', 133),
(672, '25', 'waso', 134),
(673, '25', 'wamba west', 134),
(674, '25', 'wamba east', 134),
(675, '25', 'wamba north', 134),
(676, '26', 'kapomboi', 135),
(677, '26', 'kwanza', 135),
(678, '26', 'keiyo', 135),
(679, '26', 'bidii', 135),
(680, '26', 'chepchoina', 136),
(681, '26', 'endebess', 136),
(682, '26', 'matumbei', 136),
(683, '26', 'kinyoro', 137),
(684, '26', 'matisi', 137),
(685, '26', 'tuwani', 137),
(686, '26', 'saboti', 137),
(687, '26', 'machewa', 137),
(688, '26', 'kiminini', 138),
(689, '26', 'waitaluk', 138),
(690, '26', 'sirende', 138),
(691, '26', 'hospital', 138),
(692, '26', 'sikhendu', 138),
(693, '26', 'nabiswa', 138),
(694, '26', 'sinyerere', 139),
(695, '26', 'makutano', 139),
(696, '26', 'kaplamai', 139),
(697, '26', 'motosiet', 139),
(698, '26', 'cherangany/suwerwa', 139),
(699, '26', 'chepsiro/kiptoror', 139),
(700, '26', 'sitatunga', 139),
(701, '27', 'moi\'s bridge', 140),
(702, '27', 'kapkures', 140),
(703, '27', 'ziwa', 140),
(704, '27', 'segero/barsombe', 140),
(705, '27', 'kipsomba', 140),
(706, '27', 'soy', 140),
(707, '27', 'kuinet/kapsuswa', 140),
(708, '27', 'ngenyilel', 141),
(709, '27', 'tapsagoi', 141),
(710, '27', 'kamagut', 141),
(711, '27', 'kiplombe', 141),
(712, '27', 'kapsaos', 141),
(713, '27', 'huruma', 141),
(714, '27', 'tembelio', 142),
(715, '27', 'sergoit', 142),
(716, '27', 'karuna/meibeki', 142),
(717, '27', 'moiben', 142),
(718, '27', 'kimumu', 142),
(719, '27', 'kapsoya', 143),
(720, '27', 'kaptagat', 143),
(721, '27', 'ainabkoi/olare', 143),
(722, '27', 'simat/kapseret', 144),
(723, '27', 'kipkenyo', 144),
(724, '27', 'ngeria', 144),
(725, '27', 'megun', 144),
(726, '27', 'langas', 144),
(727, '27', 'racecourse', 145),
(728, '27', 'cheptiret/kipchamo', 145),
(729, '27', 'tulwet/chuiyat', 145),
(730, '27', 'tarakwa', 145),
(731, '28', 'kapyego', 146),
(732, '28', 'sambirir', 146),
(733, '28', 'endo', 146),
(734, '28', 'embobut / embulot', 146),
(735, '28', 'lelan', 147),
(736, '28', 'sengwer', 147),
(737, '28', 'cherang\'any/chebororwa', 147),
(738, '28', 'moiben/kuserwo', 147),
(739, '28', 'kapsowar', 147),
(740, '28', 'arror', 147),
(741, '28', 'emsoo', 148),
(742, '28', 'kamariny', 148),
(743, '28', 'kapchemutwa', 148),
(744, '28', 'tambach', 148),
(745, '28', 'kaptarakwa', 149),
(746, '28', 'chepkorio', 149),
(747, '28', 'soy north', 149),
(748, '28', 'soy south', 149),
(749, '28', 'kabiemit', 149),
(750, '28', 'metkei', 149),
(751, '29', 'songhor/soba', 150),
(752, '29', 'tindiret', 150),
(753, '29', 'chemelil/chemase', 150),
(754, '29', 'kapsimotwo', 150),
(755, '29', 'kabwareng', 151),
(756, '29', 'terik', 151),
(757, '29', 'kemeloi-maraba', 151),
(758, '29', 'kobujoi', 151),
(759, '29', 'kaptumo-kaboi', 151),
(760, '29', 'koyo-ndurio', 151),
(761, '29', 'nandi hills', 152),
(762, '29', 'chepkunyuk', 152),
(763, '29', 'ol\'lessos', 152),
(764, '29', 'kapchorua', 152),
(765, '29', 'chemundu/kapng\'etuny', 153),
(766, '29', 'kosirai', 153),
(767, '29', 'lelmokwo/ngechek', 153),
(768, '29', 'kaptel/kamoiywo', 153),
(769, '29', 'kiptuya', 153),
(770, '29', 'chepkumia', 154),
(771, '29', 'kapkangani', 154),
(772, '29', 'kapsabet', 154),
(773, '29', 'kilibwoni', 154),
(774, '29', 'chepterwai', 155),
(775, '29', 'kipkaren', 155),
(776, '29', 'kurgung/surungai', 155),
(777, '29', 'kabiyet', 155),
(778, '29', 'ndalat', 155),
(779, '29', 'kabisaga', 155),
(780, '29', 'sangalo/kebulonik', 155),
(781, '30', 'tirioko', 156),
(782, '30', 'kolowa', 156),
(783, '30', 'ribkwo', 156),
(784, '30', 'silale', 156),
(785, '30', 'loiyamorock', 156),
(786, '30', 'tangulbei/korossi', 156),
(787, '30', 'churo/amaya', 156),
(788, '30', 'barwessa', 157),
(789, '30', 'kabartonjo', 157),
(790, '30', 'saimo/kipsaraman', 157),
(791, '30', 'saimo/soi', 157),
(792, '30', 'bartabwa', 157),
(793, '30', 'kabarnet', 158),
(794, '30', 'sacho', 158),
(795, '30', 'tenges', 158),
(796, '30', 'ewalel chapchap', 158),
(797, '30', 'kapropita', 158),
(798, '30', 'marigat', 159),
(799, '30', 'ilchamus', 159),
(800, '30', 'mochongoi', 159),
(801, '30', 'mukutani', 159),
(802, '30', 'mogotio', 160),
(803, '30', 'emining', 160),
(804, '30', 'kisanana', 160),
(805, '30', 'lembus', 161),
(806, '30', 'lembus kwen', 161),
(807, '30', 'ravine', 161),
(808, '30', 'mumberes/maji mazuri', 161),
(809, '30', 'lembus/perkerra', 161),
(810, '30', 'koibatek', 161),
(811, '31', 'olmoran', 162),
(812, '31', 'rumuruti township', 162),
(813, '31', 'kinamba', 162),
(814, '31', 'marmanet', 162),
(815, '31', 'igwamiti', 162),
(816, '31', 'salama', 162),
(817, '31', 'ngobit', 163),
(818, '31', 'tigithi', 163),
(819, '31', 'thingithu', 163),
(820, '31', 'nanyuki', 163),
(821, '31', 'umande', 163),
(822, '31', 'sosian', 164),
(823, '31', 'segera', 164),
(824, '31', 'mukogondo west', 164),
(825, '31', 'mukogondo east', 164),
(826, '32', 'mariashoni', 165),
(827, '32', 'elburgon', 165),
(828, '32', 'turi', 165),
(829, '32', 'molo', 165),
(830, '32', 'maunarok', 166),
(831, '32', 'mauche', 166),
(832, '32', 'kihingo', 166),
(833, '32', 'nessuit', 166),
(834, '32', 'lare', 166),
(835, '32', 'njoro', 166),
(836, '32', 'biashara', 167),
(837, '32', 'hells gate', 167),
(838, '32', 'lakeview', 167),
(839, '32', 'maai-mahiu', 167),
(840, '32', 'maiella', 167),
(841, '32', 'olkaria', 167),
(842, '32', 'naivasha east', 167),
(843, '32', 'viwandani', 167),
(844, '32', 'gilgil', 168),
(845, '32', 'elementaita', 168),
(846, '32', 'mbaruk/eburu', 168),
(847, '32', 'malewa west', 168),
(848, '32', 'murindati', 168),
(849, '32', 'amalo', 169),
(850, '32', 'keringet', 169),
(851, '32', 'kiptagich', 169),
(852, '32', 'tinet', 169),
(853, '32', 'kiptororo', 170),
(854, '32', 'nyota', 170),
(855, '32', 'sirikwa', 170),
(856, '32', 'kamara', 170),
(857, '32', 'subukia', 171),
(858, '32', 'waseges', 171),
(859, '32', 'kabazi', 171),
(860, '32', 'menengai west', 172),
(861, '32', 'soin', 172),
(862, '32', 'visoi', 172),
(863, '32', 'mosop', 172),
(864, '32', 'solai', 172),
(865, '32', 'dundori', 173),
(866, '32', 'kabatini', 173),
(867, '32', 'kiamaina', 173),
(868, '32', 'lanet/umoja', 173),
(869, '32', 'bahati', 173),
(870, '32', 'barut', 174),
(871, '32', 'london', 174),
(872, '32', 'kaptembwo', 174),
(873, '32', 'kapkures', 174),
(874, '32', 'rhoda', 174),
(875, '32', 'shaabab', 174),
(876, '32', 'biashara', 175),
(877, '32', 'kivumbini', 175),
(878, '32', 'flamingo', 175),
(879, '32', 'menengai', 175),
(880, '32', 'nakuru east', 175),
(881, '33', 'kilgoris central', 176),
(882, '33', 'keyian', 176),
(883, '33', 'angata barikoi', 176),
(884, '33', 'shankoe', 176),
(885, '33', 'kimintet', 176),
(886, '33', 'lolgorian', 176),
(887, '33', 'ilkerin', 177),
(888, '33', 'ololmasani', 177),
(889, '33', 'mogondo', 177),
(890, '33', 'kapsasian', 177),
(891, '33', 'olpusimoru', 178),
(892, '33', 'olokurto', 178),
(893, '33', 'narok town', 178),
(894, '33', 'nkareta', 178),
(895, '33', 'olorropil', 178),
(896, '33', 'melili', 178),
(897, '33', 'mosiro', 179),
(898, '33', 'ildamat', 179),
(899, '33', 'keekonyokie', 179),
(900, '33', 'suswa', 179),
(901, '33', 'majimoto/naroosura', 180),
(902, '33', 'ololulung\'a', 180),
(903, '33', 'melelo', 180),
(904, '33', 'loita', 180),
(905, '33', 'sogoo', 180),
(906, '33', 'sagamian', 180),
(907, '33', 'ilmotiok', 181),
(908, '33', 'mara', 181),
(909, '33', 'siana', 181),
(910, '33', 'naikarra', 181),
(911, '34', 'olkeri', 182),
(912, '34', 'ongata rongai', 182),
(913, '34', 'nkaimurunya', 182),
(914, '34', 'oloolua', 182),
(915, '34', 'ngong', 182),
(916, '34', 'purko', 183),
(917, '34', 'ildamat', 183),
(918, '34', 'dalalekutuk', 183),
(919, '34', 'matapato north', 183),
(920, '34', 'matapato south', 183),
(921, '34', 'kaputiei north', 184),
(922, '34', 'kitengela', 184),
(923, '34', 'oloosirkon/sholinke', 184),
(924, '34', 'kenyawa-poka', 184),
(925, '34', 'imaroro', 184),
(926, '34', 'keekonyokie', 185),
(927, '34', 'iloodokilani', 185),
(928, '34', 'magadi', 185),
(929, '34', 'ewuaso oonkidong\'i', 185),
(930, '34', 'mosiro', 185),
(931, '34', 'entonet/lenkisim', 186),
(932, '34', 'mbirikani/eselenkei', 186),
(933, '34', 'kuku', 186),
(934, '34', 'rombo', 186),
(935, '34', 'kimana', 186),
(936, '35', 'londiani', 187),
(937, '35', 'kedowa/kimugul', 187),
(938, '35', 'chepseon', 187),
(939, '35', 'tendeno/sorget', 187),
(940, '35', 'kunyak', 188),
(941, '35', 'kamasian', 188),
(942, '35', 'kipkelion', 188),
(943, '35', 'chilchila', 188),
(944, '35', 'kapsoit', 189),
(945, '35', 'ainamoi', 189),
(946, '35', 'kapkugerwet', 189),
(947, '35', 'kipchebor', 189),
(948, '35', 'kipchimchim', 189),
(949, '35', 'kapsaos', 189),
(950, '35', 'kisiara', 190),
(951, '35', 'tebesonik', 190),
(952, '35', 'cheboin', 190),
(953, '35', 'chemosot', 190),
(954, '35', 'litein', 190),
(955, '35', 'cheplanget', 190),
(956, '35', 'kapkatet', 190),
(957, '35', 'waldai', 191),
(958, '35', 'kabianga', 191),
(959, '35', 'cheptororiet/seretut', 191),
(960, '35', 'chaik', 191),
(961, '35', 'kapsuser', 191),
(962, '35', 'sigowet', 192),
(963, '35', 'kaplelartet', 192),
(964, '35', 'soliat', 192),
(965, '35', 'soin', 192),
(966, '36', 'ndanai/abosi', 193),
(967, '36', 'chemagel', 193),
(968, '36', 'kipsonoi', 193),
(969, '36', 'kapletundo', 193),
(970, '36', 'rongena/manaret', 193),
(971, '36', 'kong\'asis', 194),
(972, '36', 'nyangores', 194),
(973, '36', 'sigor', 194),
(974, '36', 'chebunyo', 194),
(975, '36', 'siongiroi', 194),
(976, '36', 'merigi', 195),
(977, '36', 'kembu', 195),
(978, '36', 'longisa', 195),
(979, '36', 'kipreres', 195),
(980, '36', 'chemaner', 195),
(981, '36', 'silibwet township', 196),
(982, '36', 'ndaraweta', 196),
(983, '36', 'singorwet', 196),
(984, '36', 'chesoen', 196),
(985, '36', 'mutarakwa', 196),
(986, '36', 'chepchabas', 197),
(987, '36', 'kimulot', 197),
(988, '36', 'mogogosiek', 197),
(989, '36', 'boito', 197),
(990, '36', 'embomos', 197),
(991, '37', 'mautuma', 198),
(992, '37', 'lugari', 198),
(993, '37', 'lumakanda', 198),
(994, '37', 'chekalini', 198),
(995, '37', 'chevaywa', 198),
(996, '37', 'lwandeti', 198),
(997, '37', 'likuyani', 199),
(998, '37', 'sango', 199),
(999, '37', 'kongoni', 199),
(1000, '37', 'nzoia', 199),
(1001, '37', 'sinoko', 199),
(1002, '37', 'west kabras', 200),
(1003, '37', 'chemuche', 200),
(1004, '37', 'east kabras', 200),
(1005, '37', 'butali/chegulo', 200),
(1006, '37', 'manda-shivanga', 200),
(1007, '37', 'shirugu-mugai', 200),
(1008, '37', 'south kabras', 200),
(1009, '37', 'butsotso east', 201),
(1010, '37', 'butsotso south', 201),
(1011, '37', 'butsotso central', 201),
(1012, '37', 'sheywe', 201),
(1013, '37', 'mahiakalo', 201),
(1014, '37', 'shirere', 201),
(1015, '37', 'ingostse-mathia', 202),
(1016, '37', 'shinoyi-shikomari-', 202),
(1017, '37', 'bunyala west', 202),
(1018, '37', 'bunyala east', 202),
(1019, '37', 'bunyala central', 202),
(1020, '37', 'mumias central', 204),
(1021, '37', 'mumias north', 204),
(1022, '37', 'etenje', 204),
(1023, '37', 'musanda', 204),
(1024, '37', 'lubinu/lusheya', 204),
(1025, '37', 'isongo/makunga/malaha', 204),
(1026, '37', 'east wanga', 204),
(1027, '37', 'koyonzo', 205),
(1028, '37', 'kholera', 205),
(1029, '37', 'khalaba', 205),
(1030, '37', 'mayoni', 205),
(1031, '37', 'namamali', 205),
(1032, '37', 'marama west', 206),
(1033, '37', 'marama central', 206),
(1034, '37', 'marenyo - shianda', 206),
(1035, '37', 'marama north', 206),
(1036, '37', 'marama south', 206),
(1037, '37', 'kisa north', 207),
(1038, '37', 'kisa east', 207),
(1039, '37', 'kisa west', 207),
(1040, '37', 'kisa central', 207),
(1041, '37', 'isukha north', 208),
(1042, '37', 'murhanda', 208),
(1043, '37', 'isukha central', 208),
(1044, '37', 'isukha south', 208),
(1045, '37', 'isukha east', 208),
(1046, '37', 'isukha west', 208),
(1047, '37', 'idakho south', 209),
(1048, '37', 'idakho east', 209),
(1049, '37', 'idakho north', 209),
(1050, '37', 'idakho central', 209),
(1051, '38', 'lugaga-wamuluma', 210),
(1052, '38', 'south maragoli', 210),
(1053, '38', 'central maragoli', 210),
(1054, '38', 'mungoma', 210),
(1055, '38', 'lyaduywa/izava', 211),
(1056, '38', 'west sabatia', 211),
(1057, '38', 'chavakali', 211),
(1058, '38', 'north maragoli', 211),
(1059, '38', 'wodanga', 211),
(1060, '38', 'busali', 211),
(1061, '38', 'shiru', 212),
(1062, '38', 'muhudu', 212),
(1063, '38', 'shamakhokho', 212),
(1064, '38', 'gisambai', 212),
(1065, '38', 'banja', 212),
(1066, '38', 'tambua', 212),
(1067, '38', 'jepkoyai', 212),
(1068, '38', 'luanda township', 213),
(1069, '38', 'wemilabi', 213),
(1070, '38', 'mwibona', 213),
(1071, '38', 'luanda south', 213),
(1072, '38', 'emabungo', 213),
(1073, '38', 'north east bunyore', 214),
(1074, '38', 'central bunyore', 214),
(1075, '38', 'west bunyore', 214),
(1076, '39', 'cheptais', 215),
(1077, '39', 'chesikaki', 215),
(1078, '39', 'chepyuk', 215),
(1079, '39', 'kapkateny', 215),
(1080, '39', 'kaptama', 215),
(1081, '39', 'elgon', 215),
(1082, '39', 'namwela', 216),
(1083, '39', 'malakisi/south kulisiru', 216),
(1084, '39', 'lwandanyi', 216),
(1085, '39', 'kabuchai/chwele', 217),
(1086, '39', 'west nalondo', 217),
(1087, '39', 'bwake/luuya', 217),
(1088, '39', 'mukuyuni', 217),
(1089, '39', 'south bukusu', 218),
(1090, '39', 'bumula', 218),
(1091, '39', 'khasoko', 218),
(1092, '39', 'kabula', 218),
(1093, '39', 'kimaeti', 218),
(1094, '39', 'west bukusu', 218),
(1095, '39', 'siboti', 218),
(1096, '39', 'bukembe west', 219),
(1097, '39', 'bukembe east', 219),
(1098, '39', 'township', 219),
(1099, '39', 'khalaba', 219),
(1100, '39', 'musikoma', 219),
(1101, '39', 'east sang\'alo', 219),
(1102, '39', 'marakaru/tuuti', 219),
(1103, '39', 'sang\'alo west', 219),
(1104, '39', 'mihuu', 220),
(1105, '39', 'ndivisi', 220),
(1106, '39', 'maraka', 220),
(1107, '39', 'misikhu', 221),
(1108, '39', 'sitikho', 221),
(1109, '39', 'matulo', 221),
(1110, '39', 'bokoli', 221),
(1111, '39', 'kimilili', 222),
(1112, '39', 'kibingei', 222),
(1113, '39', 'maeni', 222),
(1114, '39', 'kamukuywa', 222),
(1115, '39', 'mbakalo', 223),
(1116, '39', 'naitiri/kabuyefwe', 223),
(1117, '39', 'milima', 223),
(1118, '39', 'ndalu/ tabani', 223),
(1119, '39', 'tongaren', 223),
(1120, '39', 'soysambu/ mitua', 223),
(1121, '40', 'malaba central', 224),
(1122, '40', 'malaba north', 224),
(1123, '40', 'ang\'urai south', 224),
(1124, '40', 'ang\'urai north', 224),
(1125, '40', 'ang\'urai east', 224),
(1126, '40', 'malaba south', 224),
(1127, '40', 'ang\'orom', 225),
(1128, '40', 'chakol south', 225),
(1129, '40', 'chakol north', 225),
(1130, '40', 'amukura west', 225),
(1131, '40', 'amukura east', 225),
(1132, '40', 'amukura central', 225),
(1133, '40', 'nambale township', 226),
(1134, '40', 'bukhayo north/waltsi', 226),
(1135, '40', 'bukhayo east', 226),
(1136, '40', 'bukhayo central', 226),
(1137, '40', 'bukhayo west', 227),
(1138, '40', 'mayenje', 227),
(1139, '40', 'matayos south', 227),
(1140, '40', 'busibwabo', 227),
(1141, '40', 'burumba', 227),
(1142, '40', 'marachi west', 228),
(1143, '40', 'kingandole', 228),
(1144, '40', 'marachi central', 228),
(1145, '40', 'marachi east', 228),
(1146, '40', 'marachi north', 228),
(1147, '40', 'elugulu', 228),
(1148, '40', 'namboboto nambuku', 229),
(1149, '40', 'nangina', 229),
(1150, '40', 'ageng\'a nanguba', 229),
(1151, '40', 'bwiri', 229),
(1152, '40', 'bunyala central', 230),
(1153, '40', 'bunyala north', 230),
(1154, '40', 'bunyala west', 230),
(1155, '40', 'bunyala south', 230),
(1156, '41', 'west ugenya', 231),
(1157, '41', 'ukwala', 231),
(1158, '41', 'north ugenya', 231),
(1159, '41', 'east ugenya', 231),
(1160, '41', 'sidindi', 290),
(1161, '41', 'sigomere', 290),
(1162, '41', 'ugunja', 290),
(1163, '41', 'usonga', 232),
(1164, '41', 'west alego', 232),
(1165, '41', 'central alego', 232),
(1166, '41', 'siaya township', 232),
(1167, '41', 'north alego', 232),
(1168, '41', 'south east alego', 232),
(1169, '41', 'north gem', 233),
(1170, '41', 'west gem', 233),
(1171, '41', 'central gem', 233),
(1172, '41', 'yala township', 233),
(1173, '41', 'east gem', 233),
(1174, '41', 'south gem', 233),
(1175, '41', 'west yimbo', 234),
(1176, '41', 'central sakwa', 234),
(1177, '41', 'south sakwa', 234),
(1178, '41', 'yimbo east', 234),
(1179, '41', 'west sakwa', 234),
(1180, '41', 'north sakwa', 234),
(1181, '41', 'east asembo', 235),
(1182, '41', 'west asembo', 235),
(1183, '41', 'north uyoma', 235),
(1184, '41', 'south uyoma', 235),
(1185, '41', 'west uyoma', 235),
(1186, '42', 'kajulu', 236),
(1187, '42', 'kolwa east', 236),
(1188, '42', 'manyatta \'b\'', 236),
(1189, '42', 'nyalenda \'a\'', 236),
(1190, '42', 'kolwa central', 236),
(1191, '42', 'south west kisumu', 237),
(1192, '42', 'central kisumu', 237),
(1193, '42', 'kisumu north', 237),
(1194, '42', 'west kisumu', 237),
(1195, '42', 'north west kisumu', 237),
(1196, '42', 'railways', 238),
(1197, '42', 'migosi', 238),
(1198, '42', 'shaurimoyo kaloleni', 238),
(1199, '42', 'market milimani', 238),
(1200, '42', 'kondele', 238),
(1201, '42', 'nyalenda b', 238),
(1202, '42', 'west seme', 239),
(1203, '42', 'central seme', 239),
(1204, '42', 'east seme', 239),
(1205, '42', 'north seme', 239),
(1206, '42', 'east kano/wawidhi', 240),
(1207, '42', 'awasi/onjiko', 240),
(1208, '42', 'ahero', 240),
(1209, '42', 'kabonyo/kanyagwal', 240),
(1210, '42', 'kobura', 240),
(1211, '42', 'miwani', 241),
(1212, '42', 'ombeyi', 241),
(1213, '42', 'masogo/nyang\'oma', 241),
(1214, '42', 'chemelil', 241),
(1215, '42', 'muhoroni/koru', 241),
(1216, '42', 'south west nyakach', 242),
(1217, '42', 'north nyakach', 242),
(1218, '42', 'central nyakach', 242),
(1219, '42', 'west nyakach', 242),
(1220, '42', 'south east nyakach', 242),
(1221, '43', 'west kasipul', 243),
(1222, '43', 'south kasipul', 243),
(1223, '43', 'central kasipul', 243),
(1224, '43', 'east kamagak', 243),
(1225, '43', 'west kamagak', 243),
(1226, '43', 'kabondo east', 244),
(1227, '43', 'kabondo west', 244),
(1228, '43', 'kokwanyo/kakelo', 244),
(1229, '43', 'kojwach', 244),
(1230, '43', 'west karachuonyo', 245),
(1231, '43', 'north karachuonyo', 245),
(1232, '43', 'central', 245),
(1233, '43', 'kanyaluo', 245),
(1234, '43', 'kibiri', 245),
(1235, '43', 'wangchieng', 245),
(1236, '43', 'kendu bay town', 245),
(1237, '43', 'west gem', 246),
(1238, '43', 'east gem', 246),
(1239, '43', 'kagan', 246),
(1240, '43', 'kochia', 246),
(1241, '43', 'homa bay central', 247),
(1242, '43', 'homa bay arujo', 247),
(1243, '43', 'homa bay west', 247),
(1244, '43', 'homa bay east', 247),
(1245, '43', 'kwabwai', 248),
(1246, '43', 'kanyadoto', 248),
(1247, '43', 'kanyikela', 248),
(1248, '43', 'north kabuoch', 248),
(1249, '43', 'kabuoch south/pala', 248),
(1250, '43', 'kanyamwa kologi', 248),
(1251, '43', 'kanyamwa kosewe', 248),
(1252, '43', 'mfangano island', 249),
(1253, '43', 'rusinga island', 249),
(1254, '43', 'kasgunga', 249),
(1255, '43', 'gembe', 249),
(1256, '43', 'lambwe', 249),
(1257, '43', 'gwassi south', 250),
(1258, '43', 'gwassi north', 250),
(1259, '43', 'kaksingri west', 250),
(1260, '43', 'ruma kaksingri east', 250),
(1261, '44', 'north kamagambo', 251),
(1262, '44', 'central kamagambo', 251),
(1263, '44', 'east kamagambo', 251),
(1264, '44', 'south kamagambo', 251),
(1265, '44', 'north sakwa', 252),
(1266, '44', 'south sakwa', 252),
(1267, '44', 'west sakwa', 252),
(1268, '44', 'central sakwa', 252),
(1269, '44', 'god jope', 253),
(1270, '44', 'suna central', 253),
(1271, '44', 'kakrao', 253),
(1272, '44', 'kwa', 253),
(1273, '44', 'wiga', 254),
(1274, '44', 'wasweta ii', 254),
(1275, '44', 'ragana-oruba', 254),
(1276, '44', 'wasimbete', 254),
(1277, '44', 'west kanyamkago', 255),
(1278, '44', 'north kanyamkago', 255),
(1279, '44', 'central kanyamkago', 255),
(1280, '44', 'south kanyamkago', 255),
(1281, '44', 'east kanyamkago', 255),
(1282, '44', 'kachien\'g', 256),
(1283, '44', 'kanyasa', 256),
(1284, '44', 'north kadem', 256),
(1285, '44', 'macalder/kanyarwanda', 256),
(1286, '44', 'kaler', 256),
(1287, '44', 'got kachola', 256),
(1288, '44', 'muhuru', 256),
(1289, '44', 'bukira east', 257),
(1290, '44', 'bukira centrl/ikerege', 257),
(1291, '44', 'isibania', 257),
(1292, '44', 'makerero', 257),
(1293, '44', 'masaba', 257),
(1294, '44', 'tagare', 257),
(1295, '44', 'nyamosense/komosoko', 257),
(1296, '44', 'gokeharaka/getambwega', 258),
(1297, '44', 'ntimaru west', 258),
(1298, '44', 'ntimaru east', 258),
(1299, '44', 'nyabasi east', 258),
(1300, '44', 'nyabasi west', 258),
(1301, '45', 'bomariba', 259),
(1302, '45', 'bogiakumu', 259),
(1303, '45', 'bomorenda', 259),
(1304, '45', 'riana', 259),
(1305, '45', 'tabaka', 260),
(1306, '45', 'boikang\'a', 260),
(1307, '45', 'bogetenga', 260),
(1308, '45', 'borabu / chitago', 260),
(1309, '45', 'moticho', 260),
(1310, '45', 'getenga', 260),
(1311, '45', 'bombaba borabu', 261),
(1312, '45', 'boochi borabu', 261),
(1313, '45', 'bokimonge', 261),
(1314, '45', 'magenche', 261),
(1315, '45', 'masige west', 262),
(1316, '45', 'masige east', 262),
(1317, '45', 'bobasi central', 262),
(1318, '45', 'nyacheki', 262),
(1319, '45', 'bobasi bogetaorio', 262),
(1320, '45', 'bobasi chache', 262),
(1321, '45', 'sameta/mokwerero', 262),
(1322, '45', 'bobasi boitangare', 262),
(1323, '45', 'majoge', 263),
(1324, '45', 'boochi/tendere', 263),
(1325, '45', 'bosoti/sengera', 263),
(1326, '45', 'ichuni', 264),
(1327, '45', 'nyamasibi', 264),
(1328, '45', 'masimba', 264),
(1329, '45', 'gesusu', 264),
(1330, '45', 'kiamokama', 264),
(1331, '45', 'bobaracho', 265),
(1332, '45', 'kisii central', 265),
(1333, '45', 'keumbu', 265),
(1334, '45', 'kiogoro', 265),
(1335, '45', 'birongo', 265),
(1336, '45', 'ibeno', 265),
(1337, '45', 'monyerero', 266),
(1338, '45', 'sensi', 266),
(1339, '45', 'marani', 266),
(1340, '45', 'kegogi', 266),
(1341, '45', 'bogusero', 267),
(1342, '45', 'bogeka', 267),
(1343, '45', 'nyakoe', 267),
(1344, '45', 'kitutu   central', 267),
(1345, '45', 'nyatieko', 267),
(1346, '46', 'rigoma', 268),
(1347, '46', 'gachuba', 268),
(1348, '46', 'kemera', 268),
(1349, '46', 'magombo', 268),
(1350, '46', 'manga', 268),
(1351, '46', 'gesima', 268),
(1352, '46', 'nyamaiya', 269),
(1353, '46', 'bogichora', 269),
(1354, '46', 'bosamaro', 269),
(1355, '46', 'bonyamatuta', 269),
(1356, '46', 'township', 269),
(1357, '46', 'itibo', 270),
(1358, '46', 'bomwagamo', 270),
(1359, '46', 'bokeira', 270),
(1360, '46', 'magwagwa', 270),
(1361, '46', 'ekerenyo', 270),
(1362, '46', 'mekenene', 271),
(1363, '46', 'kiabonyoru', 271),
(1364, '46', 'nyansiongo', 271),
(1365, '46', 'esise', 271),
(1366, '47', 'kitisuru', 272),
(1367, '47', 'parklands/highridge', 272),
(1368, '47', 'karura', 272),
(1369, '47', 'kangemi', 272),
(1370, '47', 'mountain view', 272),
(1371, '47', 'kilimani', 273),
(1372, '47', 'kawangware', 273),
(1373, '47', 'gatina', 273),
(1374, '47', 'kileleshwa', 273),
(1375, '47', 'kabiro', 273),
(1376, '47', 'mutuini', 274),
(1377, '47', 'ngando', 274),
(1378, '47', 'riruta', 274),
(1379, '47', 'uthiru/ruthimitu', 274),
(1380, '47', 'waithaka', 274),
(1381, '47', 'karen', 275),
(1382, '47', 'nairobi west', 275),
(1383, '47', 'mugumo-ini', 275),
(1384, '47', 'south-c', 275),
(1385, '47', 'nyayo highrise', 275),
(1386, '47', 'laini saba', 276),
(1387, '47', 'lindi', 276),
(1388, '47', 'makina', 276),
(1389, '47', 'woodley/kenyatta golf', 276),
(1390, '47', 'sarangombe', 276),
(1391, '47', 'githurai', 277),
(1392, '47', 'kahawa west', 277),
(1393, '47', 'zimmerman', 277),
(1394, '47', 'roysambu', 277),
(1395, '47', 'kahawa', 277),
(1396, '47', 'claycity', 278),
(1397, '47', 'mwiki', 278),
(1398, '47', 'kasarani', 278),
(1399, '47', 'njiru', 278),
(1400, '47', 'ruai', 278),
(1401, '47', 'baba dogo', 279),
(1402, '47', 'utalii', 279),
(1403, '47', 'mathare north', 279),
(1404, '47', 'lucky summer', 279),
(1405, '47', 'korogocho', 279),
(1406, '47', 'imara daima', 280),
(1407, '47', 'kwa njenga', 280),
(1408, '47', 'kwa reuben', 280),
(1409, '47', 'pipeline', 280),
(1410, '47', 'kware', 280),
(1411, '47', 'kariobangi north', 281),
(1412, '47', 'dandora area i', 281),
(1413, '47', 'dandora area ii', 281),
(1414, '47', 'dandora area iii', 281),
(1415, '47', 'dandora area iv', 281),
(1416, '47', 'kayole north', 282),
(1417, '47', 'kayole central', 282),
(1418, '47', 'kayole south', 282),
(1419, '47', 'komarock', 282),
(1420, '47', 'matopeni', 282),
(1421, '47', 'upper savannah', 283),
(1422, '47', 'lower savannah', 283),
(1423, '47', 'embakasi', 283),
(1424, '47', 'utawala', 283),
(1425, '47', 'mihango', 283),
(1426, '47', 'umoja i', 284),
(1427, '47', 'umoja ii', 284),
(1428, '47', 'mowlem', 284),
(1429, '47', 'kariobangi south', 284),
(1430, '47', 'makongeni', 285),
(1431, '47', 'maringo/hamza', 285),
(1432, '47', 'harambee', 285),
(1433, '47', 'viwandani', 285),
(1434, '47', 'pumwani', 286),
(1435, '47', 'eastleigh north', 286),
(1436, '47', 'eastleigh south', 286),
(1437, '47', 'airbase', 286),
(1438, '47', 'california', 286),
(1439, '47', 'nairobi central', 287),
(1440, '47', 'ngara', 287),
(1441, '47', 'ziwani/kariokor', 287),
(1442, '47', 'pangani', 287),
(1443, '47', 'landimawe', 287),
(1444, '47', 'nairobi south', 287),
(1445, '47', 'hospital', 288),
(1446, '47', 'mabatini', 288),
(1447, '47', 'huruma', 288),
(1448, '47', 'ngei', 288),
(1449, '47', 'mlango kubwa', 288),
(1450, '47', 'kiamaiko', 288);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `app_jobs`
--
ALTER TABLE `app_jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `bids`
--
ALTER TABLE `bids`
  ADD PRIMARY KEY (`id`),
  ADD KEY `bids_user_id_foreign` (`user_id`),
  ADD KEY `bids_job_id_foreign` (`job_id`);

--
-- Indexes for table `blog_categories`
--
ALTER TABLE `blog_categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `blog_categories_slug_unique` (`slug`);

--
-- Indexes for table `blog_comments`
--
ALTER TABLE `blog_comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `blog_comments_blog_post_id_foreign` (`blog_post_id`),
  ADD KEY `blog_comments_user_id_foreign` (`user_id`),
  ADD KEY `blog_comments_parent_id_index` (`parent_id`);

--
-- Indexes for table `blog_posts`
--
ALTER TABLE `blog_posts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `blog_posts_slug_unique` (`slug`),
  ADD KEY `blog_posts_created_by_foreign` (`created_by`),
  ADD KEY `blog_posts_category_id_foreign` (`category_id`);

--
-- Indexes for table `blog_post_tag`
--
ALTER TABLE `blog_post_tag`
  ADD PRIMARY KEY (`blog_post_id`,`blog_tag_id`),
  ADD KEY `blog_post_tag_blog_tag_id_foreign` (`blog_tag_id`);

--
-- Indexes for table `blog_tags`
--
ALTER TABLE `blog_tags`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `blog_tags_slug_unique` (`slug`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `categories_slug_unique` (`slug`);

--
-- Indexes for table `constituencies`
--
ALTER TABLE `constituencies`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `constituency_name` (`name`);

--
-- Indexes for table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `contracts`
--
ALTER TABLE `contracts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `contracts_job_id_foreign` (`job_id`),
  ADD KEY `contracts_freelancer_id_foreign` (`freelancer_id`),
  ADD KEY `contracts_employer_id_foreign` (`employer_id`);

--
-- Indexes for table `counties`
--
ALTER TABLE `counties`
  ADD PRIMARY KEY (`id`),
  ADD KEY `county_id` (`id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_user_id_foreign` (`user_id`),
  ADD KEY `jobs_category_id_foreign` (`category_id`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `media`
--
ALTER TABLE `media`
  ADD PRIMARY KEY (`id`),
  ADD KEY `media_uploaded_by_foreign` (`uploaded_by`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `messages_sender_id_foreign` (`sender_id`),
  ADD KEY `messages_receiver_id_foreign` (`receiver_id`),
  ADD KEY `messages_job_id_foreign` (`job_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `milestones`
--
ALTER TABLE `milestones`
  ADD PRIMARY KEY (`id`),
  ADD KEY `milestones_contract_id_foreign` (`contract_id`);

--
-- Indexes for table `model_has_permissions`
--
ALTER TABLE `model_has_permissions`
  ADD PRIMARY KEY (`permission_id`,`model_id`,`model_type`),
  ADD KEY `model_has_permissions_model_id_model_type_index` (`model_id`,`model_type`);

--
-- Indexes for table `model_has_roles`
--
ALTER TABLE `model_has_roles`
  ADD PRIMARY KEY (`role_id`,`model_id`,`model_type`),
  ADD KEY `model_has_roles_model_id_model_type_index` (`model_id`,`model_type`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `notifications_user_id_foreign` (`user_id`);

--
-- Indexes for table `pages`
--
ALTER TABLE `pages`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `pages_slug_unique` (`slug`),
  ADD KEY `pages_author_id_foreign` (`author_id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payments_milestone_id_foreign` (`milestone_id`);

--
-- Indexes for table `permissions`
--
ALTER TABLE `permissions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `permissions_name_guard_name_unique` (`name`,`guard_name`);

--
-- Indexes for table `permission_groups`
--
ALTER TABLE `permission_groups`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`),
  ADD KEY `personal_access_tokens_expires_at_index` (`expires_at`);

--
-- Indexes for table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `project_slug` (`slug`),
  ADD KEY `projects_created_by_foreign` (`created_by`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD KEY `reviews_job_id_foreign` (`job_id`),
  ADD KEY `reviews_reviewer_id_foreign` (`reviewer_id`),
  ADD KEY `reviews_reviewed_id_foreign` (`reviewed_id`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `roles_name_guard_name_unique` (`name`,`guard_name`);

--
-- Indexes for table `role_has_permissions`
--
ALTER TABLE `role_has_permissions`
  ADD PRIMARY KEY (`permission_id`,`role_id`),
  ADD KEY `role_has_permissions_role_id_foreign` (`role_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `skills`
--
ALTER TABLE `skills`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `skills_name_unique` (`name`),
  ADD UNIQUE KEY `slug` (`slug`);

--
-- Indexes for table `skill_user`
--
ALTER TABLE `skill_user`
  ADD PRIMARY KEY (`skill_id`,`user_id`),
  ADD KEY `skill_user_user_id_foreign` (`user_id`);

--
-- Indexes for table `station`
--
ALTER TABLE `station`
  ADD PRIMARY KEY (`id`),
  ADD KEY `subcounty_id` (`subcounty_id`,`constituency_name`);

--
-- Indexes for table `subcounties`
--
ALTER TABLE `subcounties`
  ADD PRIMARY KEY (`id`),
  ADD KEY `constituency_name` (`name`),
  ADD KEY `subcounty_id` (`id`);

--
-- Indexes for table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tasks_project_id_foreign` (`project_id`),
  ADD KEY `tasks_assigned_to_foreign` (`assigned_to`),
  ADD KEY `tasks_created_by_foreign` (`created_by`);

--
-- Indexes for table `task_comments`
--
ALTER TABLE `task_comments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `task_comments_task_id_foreign` (`task_id`),
  ADD KEY `task_comments_user_id_foreign` (`user_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- Indexes for table `wards`
--
ALTER TABLE `wards`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `app_jobs`
--
ALTER TABLE `app_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `bids`
--
ALTER TABLE `bids`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `blog_categories`
--
ALTER TABLE `blog_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `blog_comments`
--
ALTER TABLE `blog_comments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=28;

--
-- AUTO_INCREMENT for table `blog_posts`
--
ALTER TABLE `blog_posts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `blog_tags`
--
ALTER TABLE `blog_tags`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `contracts`
--
ALTER TABLE `contracts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `counties`
--
ALTER TABLE `counties`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=48;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `media`
--
ALTER TABLE `media`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `milestones`
--
ALTER TABLE `milestones`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `pages`
--
ALTER TABLE `pages`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `permissions`
--
ALTER TABLE `permissions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=80;

--
-- AUTO_INCREMENT for table `permission_groups`
--
ALTER TABLE `permission_groups`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=110;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `skills`
--
ALTER TABLE `skills`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `station`
--
ALTER TABLE `station`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1451;

--
-- AUTO_INCREMENT for table `subcounties`
--
ALTER TABLE `subcounties`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=291;

--
-- AUTO_INCREMENT for table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `task_comments`
--
ALTER TABLE `task_comments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `bids`
--
ALTER TABLE `bids`
  ADD CONSTRAINT `bids_job_id_foreign` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `bids_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `contracts`
--
ALTER TABLE `contracts`
  ADD CONSTRAINT `contracts_employer_id_foreign` FOREIGN KEY (`employer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `contracts_freelancer_id_foreign` FOREIGN KEY (`freelancer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `contracts_job_id_foreign` FOREIGN KEY (`job_id`) REFERENCES `app_jobs` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `jobs`
--
ALTER TABLE `jobs`
  ADD CONSTRAINT `jobs_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `jobs_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `media`
--
ALTER TABLE `media`
  ADD CONSTRAINT `media_uploaded_by_foreign` FOREIGN KEY (`uploaded_by`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `messages`
--
ALTER TABLE `messages`
  ADD CONSTRAINT `messages_job_id_foreign` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `messages_receiver_id_foreign` FOREIGN KEY (`receiver_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `messages_sender_id_foreign` FOREIGN KEY (`sender_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `milestones`
--
ALTER TABLE `milestones`
  ADD CONSTRAINT `milestones_contract_id_foreign` FOREIGN KEY (`contract_id`) REFERENCES `contracts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `pages`
--
ALTER TABLE `pages`
  ADD CONSTRAINT `pages_author_id_foreign` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_milestone_id_foreign` FOREIGN KEY (`milestone_id`) REFERENCES `milestones` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_job_id_foreign` FOREIGN KEY (`job_id`) REFERENCES `jobs` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_reviewed_id_foreign` FOREIGN KEY (`reviewed_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_reviewer_id_foreign` FOREIGN KEY (`reviewer_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `skill_user`
--
ALTER TABLE `skill_user`
  ADD CONSTRAINT `skill_user_skill_id_foreign` FOREIGN KEY (`skill_id`) REFERENCES `skills` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `skill_user_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
