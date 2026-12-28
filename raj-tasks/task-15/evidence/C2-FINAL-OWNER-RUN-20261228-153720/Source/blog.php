<?php
declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(0);

$postsFile = __DIR__ . '/blogmaker/posts.json';
$posts = [];

if (is_file($postsFile) && is_readable($postsFile)) {
    $raw = file_get_contents($postsFile);
    $decoded = json_decode($raw, true);
    if (is_array($decoded)) {
        $posts = array_filter($decoded, function ($p) {
            return !empty($p['url']) && !empty($p['title']) &&
                   (empty($p['status']) || $p['status'] === 'published') &&
                   (!isset($p['published']) || $p['published'] === true || $p['published'] === 1);
        });
    }
}
?>
<!DOCTYPE html>
<html lang="fa" dir="rtl">

<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>وبلاگ راژ | مقالات برندینگ و دیجیتال‌سازی کسب‌وکار</title>
	<meta name="description" content="مقالات و راهنماهای عملی راژ درباره طراحی هویت بصری، طراحی سایت کسب‌وکارهای کوچک، برندینگ و رشد کسب‌وکارهای کوچک.">
	<link rel="canonical" href="https://rajtm.ir/blog.html">
	<meta name="robots" content="index, follow">
	<meta property="og:type" content="website">
	<meta property="og:locale" content="fa_IR">
	<meta property="og:site_name" content="راژ">
	<meta property="og:title" content="وبلاگ راژ | مقالات برندینگ و دیجیتال‌سازی کسب‌وکار">
	<meta property="og:description" content="مقالات و راهنماهای عملی راژ درباره طراحی هویت بصری، طراحی سایت کسب‌وکارهای کوچک، برندینگ و رشد کسب‌وکارهای کوچک.">
	<meta property="og:url" content="https://rajtm.ir/blog.html">
	<meta name="theme-color" content="#0B1928">
	<link rel="icon" type="image/png" href="/assets/img/raj-mark.png">
	<link rel="preload" href="/assets/fonts/vazirmatn-arabic.woff2" as="font" type="font/woff2" crossorigin>
	<link rel="stylesheet" href="/assets/css/style.css">
	<link rel="stylesheet" href="/assets/css/raj-contact-dock.css" media="print" onload="this.media='all'">
	<style>
		.page-head { padding-bottom: 8px !important; }
		.page-head .lead { margin-bottom: 0 !important; }
		.blog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; margin-top: 8px; }
		.blog-card { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 24px; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04); position: relative; }
		.blog-card:hover { transform: translateY(-5px); box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08); border-color: #bfdbfe; }
		.blog-card .badge { display: inline-block; background: #eff6ff; color: #1d4ed8; font-size: 12px; font-weight: 500; padding: 4px 11px; border-radius: 20px; margin-bottom: 14px; }
		.blog-card h3 { font-size: 1.15rem; margin: 0 0 10px; line-height: 1.5; font-weight: 700; }
		.blog-card h3 a { color: #0f172a; text-decoration: none; transition: color 0.2s; }
		.blog-card h3 a:hover { color: #2563eb; }
		.blog-card p { color: #64748b; font-size: 0.93rem; line-height: 1.7; margin: 0 0 20px; }
		.blog-card .blog-btn { display: inline-flex; align-items: center; gap: 6px; background: #f8fafc; border: 1px solid #e2e8f0; color: #1e40af; padding: 8px 16px; border-radius: 8px; font-size: 0.88rem; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: inherit; text-decoration: none; }
		.blog-card .blog-btn:hover { background: #eff6ff; border-color: #93c5fd; color: #1d4ed8; }
		.blog-card img { width: 100%; height: 170px; object-fit: cover; border-radius: 12px; margin-bottom: 16px; }
		.blog-pagination { display: flex; justify-content: center; align-items: center; gap: 12px; margin-top: 40px; padding-bottom: 20px; }
		.blog-pagination button { background: #ffffff; border: 1px solid #e2e8f0; color: #1e40af; padding: 10px 18px; border-radius: 10px; font-size: 0.9rem; font-weight: 500; cursor: pointer; font-family: inherit; transition: all 0.2s; }
		.blog-pagination button:hover:not(:disabled) { background: #eff6ff; border-color: #93c5fd; }
		.blog-pagination button:disabled { opacity: 0.4; cursor: not-allowed; }
		.blog-pagination .page-info { color: #64748b; font-size: 0.9rem; min-width: 90px; text-align: center; }
	</style>
</head>

<body>
	<a class="skip-link" href="#content">پرش به محتوا</a>
	<header class="site-header">
		<div class="container header-in">
			<a class="brand" href="/" aria-label="راژ — صفحهٔ خانه">
				<img src="/assets/img/raj-mark.png" alt="لوگوی راژ" width="40" height="40" class="brand-mark">
				<span class="brand-name">راژ</span>
			</a>
			<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="بازکردن منو">
				<span class="menu-toggle-box" aria-hidden="true"><span></span><span></span><span></span></span>
			</button>
			<nav id="site-nav" class="site-nav" aria-label="ناوبری اصلی">
				<ul>
					<li><a href="/">خانه</a></li>
					<li><a href="/services.html">خدمات</a></li>
					<li><a href="/packages.html">همکاری / بسته‌ها</a></li>
					<li><a href="/work.html">نمونه‌کارها</a></li>
					<li><a href="/process.html">فرآیند</a></li>
					<li><a href="/blog.html" aria-current="page">وبلاگ</a></li>
					<li><a href="/playground.html">بازی‌خانه</a></li>
					<li><a href="/about.html">درباره راژ</a></li>
					<li><a href="/contact.html">تماس</a></li>
				</ul>
				<a class="btn btn--primary btn--sm nav-cta--panel" href="/contact.html">شروع گفت‌وگو</a>
			</nav>
			<a class="btn btn--primary btn--sm nav-cta--header" href="/contact.html">شروع گفت‌وگو</a>
		</div>
	</header>

	<main id="content">
		<section class="section page-head">
			<div class="container">
				<p class="eyebrow">وبلاگ راژ</p>
				<h1>مقالات و راهنماهای عملی برای رشد کسب‌وکارهای کوچک</h1>
				<p class="lead">اینجا درباره طراحی هویت بصری، طراحی سایت، برندینگ و سیستم‌سازی کسب‌وکارهای کوچک می‌نویسیم.</p>
			</div>
		</section>

		<section class="section section--tight">
			<div class="container">
				<div id="blog-list" class="blog-grid">
<?php if (empty($posts)): ?>
    <p style="text-align:center;opacity:0.6;">هنوز مقاله‌ای منتشر نشده است.</p>
<?php else: ?>
    <?php $firstPostKey = array_key_first($posts); ?>
    <?php foreach ($posts as $postIndex => $post): ?>
        <article class="blog-card">
            <?php if (!empty($post['image']) && filter_var($post['image'], FILTER_VALIDATE_URL)): ?>
                <img src="<?= htmlspecialchars($post['image'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($post['title'] ?? '', ENT_QUOTES, 'UTF-8') ?>" loading="<?= $postIndex === $firstPostKey ? 'eager' : 'lazy' ?>"<?= $postIndex === $firstPostKey ? ' fetchpriority="high"' : '' ?>>
            <?php endif; ?>
            <span class="badge"><?= htmlspecialchars($post['date'] ?? '', ENT_QUOTES, 'UTF-8') ?></span>
            <h3>
                <a href="<?= htmlspecialchars($post['url'], ENT_QUOTES, 'UTF-8') ?>">
                    <?= htmlspecialchars($post['title'] ?? '', ENT_QUOTES, 'UTF-8') ?>
                </a>
            </h3>
            <p><?= htmlspecialchars($post['excerpt'] ?? '', ENT_QUOTES, 'UTF-8') ?></p>
            <a href="<?= htmlspecialchars($post['url'], ENT_QUOTES, 'UTF-8') ?>" class="blog-btn">ادامه مطلب ←</a>
        </article>
    <?php endforeach; ?>
<?php endif; ?>
				</div>
				<div id="blog-pagination" class="blog-pagination" style="display:none;">
					<button id="btn-prev">→ قبلی</button>
					<span id="page-info" class="page-info">صفحه ۱ از ۱</span>
					<button id="btn-next">بعدی ←</button>
				</div>
			</div>
		</section>
	</main>

	<footer class="site-footer">
		<div class="container footer-grid">
			<div class="footer-brand">
				<img src="/assets/img/raj-mark.png" alt="لوگوی راژ" width="50" height="50" loading="lazy">
				<p class="footer-line">راژ (RAJ) — از شناخت مسئله تا اجرای راهکار</p>
				<p class="footer-sub">استودیوی راهکارهای کسب‌وکار</p>
			</div>
			<nav class="footer-nav" aria-label="ناوبری پانوشت">
				<p class="footer-title">صفحه‌ها</p>
				<ul>
					<li><a href="/">خانه</a></li>
					<li><a href="/services.html">خدمات</a></li>
					<li><a href="/packages.html">همکاری / بسته‌ها</a></li>
					<li><a href="/work.html">نمونه‌کارها</a></li>
					<li><a href="/process.html">فرآیند</a></li>
					<li><a href="/blog.html">وبلاگ</a></li>
					<li><a href="/playground.html">بازی‌خانه</a></li>
					<li><a href="/about.html">درباره راژ</a></li>
					<li><a href="/contact.html">تماس</a></li>
				</ul>
			</nav>
			<div class="footer-contact">
				<p class="footer-title">ارتباط</p>
				<p><a class="ltr" href="mailto:rajteam.co@gmail.com" dir="ltr">rajteam.co@gmail.com</a></p>
				<p><a href="/privacy.html">حریم خصوصی</a></p>
				<p><a href="/contact.html">فرم تماس</a></p>
			</div>
		</div>
		<div class="container footer-bottom">
			<p>© ۱۴۰۵ راژ — تمامی حقوق محفوظ است.</p>
		</div>
	</footer>

	<div class="raj-dock" data-raj-dock>
		<div class="raj-dock__rail">
			<button class="raj-dock__handle" type="button" aria-expanded="false" aria-controls="raj-dock-list" aria-label="نمایش راه‌های ارتباطی" data-raj-dock-toggle>
				<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
					<path d="M8 10l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</button>
			<ul class="raj-dock__list" id="raj-dock-list" aria-label="راه‌های ارتباطی">
				<li class="raj-dock__item">
					<a class="raj-dock__btn raj-dock__btn--call" href="tel:+989135850931" aria-label="تماس تلفنی با 09135850931">
						<span class="raj-dock__ico" aria-hidden="true">
							<svg viewBox="0 0 24 24" focusable="false">
								<path d="M6.6 3h2.2l1.6 4-2 1.4a11.4 11.4 0 0 0 5.2 5.2l1.4-2 4 1.6v2.2A2.6 2.6 0 0 1 16.4 18 13.4 13.4 0 0 1 5 6.6 2.6 2.6 0 0 1 6.6 3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
							</svg>
						</span>
						<span class="raj-dock__text">
							<span class="raj-dock__label">تماس</span>
							<span class="raj-dock__meta" dir="ltr">09135850931</span>
						</span>
					</a>
				</li>
				<li class="raj-dock__item">
					<a class="raj-dock__btn raj-dock__btn--tg" href="https://t.me/rajteamco" target="_blank" rel="noopener noreferrer nofollow" aria-label="گفتگو در تلگرام با rajteamco">
						<span class="raj-dock__ico" aria-hidden="true">
							<svg viewBox="0 0 24 24" focusable="false">
								<path d="M21.5 4.3 2.9 11.2c-1 .4-1 1 .1 1.3l4.6 1.4 1.8 5.5c.2.6.4.8.9.4l2.6-1.9 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.2-1.1-.5-1.6-1.6-1.7ZM8.6 14.6l9.2-5.8c.4-.3.8-.1.5.2l-7.8 7.1-.3 3.3-1.6-4.8Z" fill="currentColor"/>
							</svg>
						</span>
						<span class="raj-dock__text">
							<span class="raj-dock__label">تلگرام</span>
							<span class="raj-dock__meta" dir="ltr">@rajteamco</span>
						</span>
					</a>
				</li>
				<li class="raj-dock__item">
					<a class="raj-dock__btn raj-dock__btn--ig" href="https://instagram.com/rajteamco" target="_blank" rel="noopener noreferrer nofollow" aria-label="اینستاگرام rajteamco">
						<span class="raj-dock__ico" aria-hidden="true">
							<svg viewBox="0 0 24 24" focusable="false">
								<path d="M12 3.6c2.7 0 3 0 4.1.1 1 0 1.6.2 2 .4.5.2.9.5 1.3.9.4.4.7.8.9 1.3.2.4.4 1 .4 2 .1 1.1.1 1.4.1 4.1s0 3-.1 4.1c0 1-.2 1.6-.4 2-.2.5-.5.9-.9 1.3-.4.4-.8.7-1.3.9-.4.2-1 .4-2 .4-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-1 0-1.6-.2-2-.4-.5-.2-.9-.5-1.3-.9-.4-.4-.7-.8-.9-1.3-.2-.4-.4-1-.4-2C3.6 15 3.6 14.7 3.6 12s0-3 .1-4.1c0-1 .2-1.6.4-2 .2-.5.5-.9.9-1.3.4-.4.8-.7 1.3-.9.4-.2 1-.4 2-.4C9 3.6 9.3 3.6 12 3.6Zm0 3.6a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.3 0 1.1 1.1 0 0 1 2.3 0Z" fill="currentColor"/>
							</svg>
						</span>
						<span class="raj-dock__text">
							<span class="raj-dock__label">اینستاگرام</span>
							<span class="raj-dock__meta" dir="ltr">@rajteamco</span>
						</span>
					</a>
				</li>
			</ul>
		</div>
	</div>

	<script src="/assets/js/raj-contact-dock.js" defer></script>
	<script src="/raj-chatbot/chatbot.js" defer data-dock-aware="false" data-bottom="60"></script>
	<script src="/assets/js/main.js" defer></script>

	<script>
		let allPosts = [];
		(function () {
		    "use strict";
		
		    const POSTS_PER_PAGE = 6;
		
		    const container = document.getElementById("blog-list");
		    const pagination = document.getElementById("blog-pagination");
		    const prev = document.getElementById("btn-prev");
		    const next = document.getElementById("btn-next");
		    const info = document.getElementById("page-info");
		
		    if (!container || !pagination || !prev || !next || !info) return;
		
		    const cards = Array.from(container.querySelectorAll(".blog-card"));
		    const totalPages = Math.ceil(cards.length / POSTS_PER_PAGE);
		
		    let currentPage = 1;
		
		    function renderPage() {
		        const start = (currentPage - 1) * POSTS_PER_PAGE;
		        const end = start + POSTS_PER_PAGE;
		
		        cards.forEach((card, index) => {
		            card.hidden = index < start || index >= end;
		        });
		
		        pagination.style.display = totalPages > 1 ? "flex" : "none";
		
		        info.textContent = `صفحه ${currentPage} از ${totalPages}`;
		        prev.disabled = currentPage === 1;
		        next.disabled = currentPage === totalPages;
		    }
		
		    prev.addEventListener("click", function () {
		        if (currentPage > 1) {
		            currentPage--;
		            renderPage();
		        }
		    });
		
		    next.addEventListener("click", function () {
		        if (currentPage < totalPages) {
		            currentPage++;
		            renderPage();
		        }
		    });
		
		    renderPage();
		})();

	</script>

	<script async src="https://www.googletagmanager.com/gtag/js?id=G-MGMPC3VVZY"></script>
	<script>
		window.dataLayer = window.dataLayer || [];
		function gtag(){dataLayer.push(arguments);}
		gtag('js', new Date());
		gtag('config', 'G-MGMPC3VVZY');
	</script>
</body>
</html>