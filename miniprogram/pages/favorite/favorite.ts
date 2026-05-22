import { questions } from '../../utils/questions'

type QuestionItem = {
  id: number
  category: string
  content: string
}

Page({
  data: {
    favoriteList: [] as QuestionItem[]
  },

  onShow() {
    this.loadFavorites()
  },

  loadFavorites() {
    const favoriteIds: number[] = wx.getStorageSync('favoriteQuestionIds') || []

    const favoriteList = questions.filter(item => favoriteIds.includes(item.id))

    this.setData({
      favoriteList
    })
  },

  removeFavorite(e: any) {
    const id = Number(e.currentTarget.dataset.id)

    wx.showModal({
      title: '取消收藏',
      content: '确定要取消收藏这个问题吗？',
      success: (res) => {
        if (res.confirm) {
          let favoriteIds: number[] = wx.getStorageSync('favoriteQuestionIds') || []

          favoriteIds = favoriteIds.filter((itemId: number) => itemId !== id)

          wx.setStorageSync('favoriteQuestionIds', favoriteIds)

          this.loadFavorites()

          wx.showToast({
            title: '已取消收藏',
            icon: 'none'
          })
        }
      }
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