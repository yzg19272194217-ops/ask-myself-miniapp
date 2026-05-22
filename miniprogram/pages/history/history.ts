Page({
  data: {
    historyList: []
  },

  onShow() {
    this.loadHistory()
  },

  loadHistory() {
    const history = wx.getStorageSync('answerHistory') || []

    this.setData({
      historyList: history
    })
  },

  deleteRecord(e: any) {
    const id = e.currentTarget.dataset.id

    wx.showModal({
      title: '删除记录',
      content: '确定要删除这条回答吗？',
      success: (res) => {
        if (res.confirm) {
          let history = wx.getStorageSync('answerHistory') || []

          history = history.filter((item: any) => item.id !== id)

          wx.setStorageSync('answerHistory', history)

          this.setData({
            historyList: history
          })

          wx.showToast({
            title: '已删除',
            icon: 'success'
          })
        }
      }
    })
  },

  clearAll() {
    if (this.data.historyList.length === 0) {
      wx.showToast({
        title: '暂无记录',
        icon: 'none'
      })
      return
    }

    wx.showModal({
      title: '清空记录',
      content: '确定要清空所有历史记录吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('answerHistory')

          this.setData({
            historyList: []
          })

          wx.showToast({
            title: '已清空',
            icon: 'success'
          })
        }
      }
    })
  }
})