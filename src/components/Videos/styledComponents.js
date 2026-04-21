import styled from 'styled-components'
import {IoIosSearch} from 'react-icons/io'

export const UnorderList = styled.ul`
  margin-left: 0px;
  padding-left: 0px;
  display: flex;
  flex-wrap: wrap;
`

export const InputContainer = styled.div`
  width: 400px;
  border: 1px solid black;
  display: flex;
  justtify-content: flex-start;
  flex-direction: row;
  border-radius: 5px;
`
export const InputElement = styled.input`
  border: none;
  outline: none;
  width: 100%;
  height: 35px;
`
export const SearchIcon = styled(IoIosSearch)`
  height: 30px;
  width: 30px;
`

export const VideoResult = styled.div`
  padding: 20px;
`
export const CloseButton = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  cursor: pointer;
`

export const SearchButton = styled(CloseButton)``

export const FailureTrext = styled.p``
export const FailureHeading = styled.h1``
export const FailureImg = styled.img`
  height: 300px;
  width: 300px;
`
export const FailureButton = styled.button`
  height: 35px;
  width: 140px;
  color: #ffffff;
  background-color: blue;
  border-radius: 5px;
`
export const FailureContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
