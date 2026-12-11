const DAY_MS = 1000 * 60 * 60 * 24; // 밀리초 단위

export const getDDay = (date: string, today = new Date()) => {
	// 마지막일자 - 오늘날짜를 구하면 dday가 계산이 됩니다.
	const [year, month, day] = date.split('.').map(Number);

	const target = Date.UTC(year, month - 1, day);
	const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

	return (target - now) / DAY_MS;
};

export const getDDayLabel = (end:string) => {
	const diff = getDDay(end);

	if (diff < 0) {
		return '기간만료';
	}
	if (diff === 0) {
		return 'D-DAY'
	}

	return `D-${diff}`;
};