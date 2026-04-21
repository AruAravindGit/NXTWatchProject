import styled from 'styled-components'
import {RiPlayListAddFill} from 'react-icons/ri'

export const VideoDetailContainer = styled.div`
  background-color: ${props => (props.darkTheme ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.darkTheme ? '#e2e8f0' : '#212121')};
`
export const VideoDetailsDirection = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`
export const TrendRouteContainer = styled.div`
  width: 100%;
  padding-left: 20px;
  padding-right: 20px;
`
export const UlRouteContainer = styled.ul`
  margin-left: 0px;
  margin-right: 0px;
  color: ${props => (props.darkTheme ? '#e2e8f0' : '#212121')};
`

export const SaveIcon = styled(RiPlayListAddFill)`
  margin-right: 10px;
  margin-top: 8px;
  height: 35px;
  width: 35px;
  color: red;
`

export const ListItem = styled.div`
  display: flex;
  flex-direction: row;
  padding: 10px;
  margin-bottom: 10px;
  justify-content: center;
`
export const RoutePara = styled.h1`
  margin: 0px;
`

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
