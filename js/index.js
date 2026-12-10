// 初始化照片輪播元件
document.addEventListener('DOMContentLoaded', function () {
	const carouselElement = document.querySelector('#carouselExampleIndicators');
	if (carouselElement) {
		new bootstrap.Carousel(carouselElement, {
			interval: 3000, // 每 3 秒自動切換
			ride: 'carousel'
		});
	}
});

// 切換指定區塊的顯示或隱藏，並同時關閉其他區塊
function toggleSection(sectionId) {
	const sections = ['info', 'reply', 'map'];
	let isSameSectionClosed = false;

	sections.forEach(id => {
		const section = document.getElementById(id);
		if (!section) return;

		if (id === sectionId) {
			const isHidden = section.style.display === 'none' || section.style.display === '';
			if (isHidden) {
				section.style.display = 'block';
				section.scrollIntoView({ behavior: 'smooth' });
			} else {
				section.style.display = 'none';
				isSameSectionClosed = true;
			}
		} else {
			section.style.display = 'none';
		}
	});

	// 若再次點擊同一按鈕將區塊收合，平滑滾動回頁面頂端
	if (isSameSectionClosed) {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
}
