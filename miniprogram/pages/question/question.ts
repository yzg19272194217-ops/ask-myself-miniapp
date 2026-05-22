import { questions, categories } from '../../utils/questions'

type QuestionItem = {
  id: number
  category: string
  content: string
}

Page({
  data: {
    categories,
    currentCategory: '全部',
    questionList: questions as QuestionItem[],
    favoriteIds: [] as number[]
  },

  onShow() {
    this.loadFavorites()
    this.filterQuestions()
  },

  loadFavorites() {
    const favoriteIds: number[] = wx.getStorageSync('favoriteQuestionIds') || []

    this.setData({
      favoriteIds
    })
  },

  changeCategory(e: any) {
    const category = e.currentTarget.dataset.category

    this.setData({
      currentCategory: category
    })

    this.filterQuestions()
  },

  filterQuestions() {
    const currentCategory = this.data.currentCategory

    if (currentCategory === '全部') {
      this.setData({
        questionList: questions
      })
      return
    }

    this.setData({
      questionList: questions.filter(item => item.category === currentCategory)
    })
  },

  toggleFavorite(e: any) {
    const id = Number(e.currentTarget.dataset.id)
    let favoriteIds: number[] = wx.getStorageSync('favoriteQuestionIds') || []

    if (favoriteIds.includes(id)) {
      favoriteIds = favoriteIds.filter(itemId => itemId !== id)

      wx.showToast({
        title: '已取消收藏',
        icon: 'none'
      })
    } else {
      favoriteIds.unshift(id)

      wx.showToast({
        title: '已收藏',
        icon: 'success'
      })
    }

    wx.setStorageSync('favoriteQuestionIds', favoriteIds)

    this.setData({
      favoriteIds
    })
  },

  writeAnswer(e: any) {
    const id = Number(e.currentTarget.dataset.id)
    const question = questions.find(item => item.id === id)

    if (!question) {
      wx.showToast({
        title: '问题不存在',
        icon: 'none'
      })
      return
    }

    wx.navigateTo({
      url: `/pages/answer/answer?id=${question.id}&content=${encodeURIComponent(question.content)}&category=${encodeURIComponent(question.category)}`
    })
  }
})