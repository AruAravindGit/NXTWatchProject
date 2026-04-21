import React from 'react'

const ContextValues = React.createContext({
  isDarkTheme: false,
  activeId: 'trending',
  changeActiveId: () => {},
  savedVideoList: [],
  updateSavedVideo: () => {},
  toggleTheme: () => {},
})
export default ContextValues
