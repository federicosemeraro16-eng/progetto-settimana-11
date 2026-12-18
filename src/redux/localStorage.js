export const loadState = () => {
    try {
        const liked = localStorage.getItem('liked')
        const recent = localStorage.getItem('recent')
        return {
            liked: liked ? JSON.parse(liked) : [],
            recent: recent ? JSON.parse(recent) : [],
        }
    } catch {
        return undefined
    }
}



export const saveState = (state) => {
    try {
        localStorage.setItem('liked', JSON.stringify(state.liked))
        localStorage.setItem('recent', JSON.stringify(state.recent))
    } catch (error) {
        console.error(error)
    }
}