Page({
  data: {
    question: {
      id: 0,
      content: '',
      category: ''
    },
    answer: ''
  },

  onLoad(options: any) {
    this.setData({
      question: {
        id: Number(options.id),
        content: decodeURIComponent(options.content || ''),
        category: decodeURIComponent(options.category || '')
      }
    })
  },

  onInput(e: any) {
    this.setData({
      answer: e.detail.value
    })
  },

  saveAnswer() {
    if (!this.data.answer.trim()) {
      wx.showToast({
        title: '先写点内容吧',
        icon: 'none'
      })
      return
    }

    const record = {
      id: Date.now(),
      questionId: this.data.question.id,
      questionCategory: this.data.question.category,
      questionContent: this.data.question.content,
      answer: this.data.answer,
      createTime: new Date().toLocaleString()
    }

    const history = wx.getStorageSync('answerHistory') || []

    history.unshift(record)

    wx.setStorageSync('answerHistory', history)

    wx.showToast({
      title: '保存成功',
      icon: 'success'
    })

    setTimeout(() => {
      wx.switchTab({
        url: '/pages/history/history'
      })
    }, 800)
  }
})