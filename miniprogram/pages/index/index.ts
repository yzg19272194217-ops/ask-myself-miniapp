import { questions, categories } from '../../utils/questions'

Page({
  data: {
    categories,
    currentCategory: '全部',
    currentQuestion: questions[0],
    favoriteIds: [] as number[],
    isFavorite: false
  },

  onLoad() {
    this.loadFavorites()
    this.changeQuestion()
  },

  onShow() {
    this.loadFavorites()
    this.updateFavoriteStatus()
  },

  loadFavorites() {
    const favoriteIds = wx.getStorageSync('favoriteQuestionIds') || []

    this.setData({
      favoriteIds
    })
  },

  getCurrentQuestionPool() {
    const currentCategory = this.data.currentCategory

    if (currentCategory === '全部') {
      return questions
    }

    return questions.filter(item => item.category === currentCategory)
  },

  changeQuestion() {
    const pool = this.getCurrentQuestionPool()

    if (pool.length === 0) {
      wx.showToast({
        title: '暂无问题',
        icon: 'none'
      })
      return
    }

    const index = Math.floor(Math.random() * pool.length)
    const currentQuestion = pool[index]

    this.setData({
      currentQuestion
    })

    this.updateFavoriteStatus(currentQuestion.id)
  },

  changeCategory(e: any) {
    const category = e.currentTarget.dataset.category

    this.setData({
      currentCategory: category
    })

    this.changeQuestion()
  },

  updateFavoriteStatus(questionId?: number) {
    const id = questionId || this.data.currentQuestion.id
    const isFavorite = this.data.favoriteIds.includes(id)

    this.setData({
      isFavorite
    })
  },

  toggleFavorite() {
    const currentQuestion = this.data.currentQuestion
    let favoriteIds = wx.getStorageSync('favoriteQuestionIds') || []

    if (favoriteIds.includes(currentQuestion.id)) {
      favoriteIds = favoriteIds.filter((id: number) => id !== currentQuestion.id)

      wx.showToast({
        title: '已取消收藏',
        icon: 'none'
      })
    } else {
      favoriteIds.unshift(currentQuestion.id)

      wx.showToast({
        title: '已收藏',
        icon: 'success'
      })
    }

    wx.setStorageSync('favoriteQuestionIds', favoriteIds)

    this.setData({
      favoriteIds,
      isFavorite: favoriteIds.includes(currentQuestion.id)
    })
  },

  writeAnswer() {
    const question = this.data.currentQuestion

    wx.navigateTo({
      url: `/pages/answer/answer?id=${question.id}&content=${encodeURIComponent(question.content)}&category=${encodeURIComponent(question.category)}`
    })
  }
})