import styled from 'styled-components'
import {RiPlayListAddFill} from 'react-icons/ri'

export const VideoDetailContainer = styled.div`
  background-color: ${props => (props.darkTheme ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.darkTheme ? '#f9f9f9' : '#0f0f0f')};
`
export const VideoDetailsDirection = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`

export const ProfileImg = styled.img`
  height: 30px;
  width: 30px;
  margin-right: 15px;
`

export const ProfileConatiner = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  padding: 10px;
`

export const TextContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
`
export const LikeContainer = styled(TextContainer)`
  color: ${props => (props.like ? '#2563eb' : '#64748b')};
`
export const DisLikeContainer = styled(TextContainer)`
  color: ${props => (props.disLike ? '#2563eb' : '#64748b')};
`
export const SaveContainer = styled(TextContainer)`
  color: ${props => (props.saveStatus ? '#2563eb' : '#64748b')};
`

export const ParaGraph = styled.p`
  font-family: 'Roboto';
  margin-top: 0px;
  margin-bottom: 10px;
`
export const ViewsParaGraph = styled(ParaGraph)`
  font-size: 13px;
  margin-left: 8px;
  margin-right: 8px;
`

export const VideoDetailsRouteContainer = styled.div`
  width: 100%;
  padding-left: 20px;
  padding-right: 20px;
`
export const TitleParaGraph = styled(ParaGraph)`
  margin-top: 10px;
`
export const LikesAndViews = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`

export const CloseButton = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  cursor: pointer;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
`

export const LikeButton = styled(CloseButton)`
  color: ${props => (props.like ? '#2563eb' : '#64748b')};
`

export const DisLikeButton = styled(CloseButton)`
  color: ${props => (props.disLike ? '#2563eb' : '#64748b')};
`
export const SaveButton = styled(CloseButton)`
  color: ${props => (props.saveStatus ? '#2563eb' : '#64748b')};
`

export const SaveIcon = styled(RiPlayListAddFill)``

export const FailureContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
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
