import styled from 'styled-components'
import {RiCloseFill} from 'react-icons/ri'

const bgImage =
  'https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png'

export const HomeContainer = styled.div`
  background-color: ${props => (props.value ? '#181818' : '#f9f9f9')};
  color: ${props => (props.value ? '#f9f9f9' : '#181818')};
`

export const HomeDirection = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: flex-start;
`
export const BannerContainer = styled.div`
  background-image: url('${bgImage}');
  background-size: cover;
  height: 200px;
  background-position: center;
`
export const RoutePara = styled.p`
  margin: 0px;
`
export const VideosContainer1 = styled.div`
  width: 100%;
  padding-left: 30px;
`

export const LogoImage = styled.img`
  height: 25px;
  width: 100px;
  margin-top: 10px;
  margin-bottom: 10px;
`

export const GetItNow = styled.button`
  border: 1px solid black;
  border-radius: 3px;
  height: 25px;
  width: 100px;
  background-color: transparent;
  margin-top: 10px;
  font-weight: 500;
`

export const CloseButton = styled.button`
  border: none;
  outline: none;
  background-color: transparent;
  cursor: pointer;
`

export const CloseContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`

export const CloseIcon = styled(RiCloseFill)`
  height: 25px;
  width: 25px;
`
