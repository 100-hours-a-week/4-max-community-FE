const WHITESPACE = /\p{White_Space}+/u;
const SEARCH_TERM = /^[\p{L}\p{N}]+$/u;

export const validateSearchKeyword = keyword => {
    const terms = keyword.split(WHITESPACE).filter(Boolean);
    if (terms.some(term => !SEARCH_TERM.test(term))) {
        return '검색어에는 문자와 숫자만 사용할 수 있습니다. 특수문자는 지원하지 않습니다.';
    }
    return '';
};
