import { Outlet, createRootRoute, useNavigate } from '@tanstack/react-router';
import * as React from 'react';
import Header from '../components/header/Header';

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const navigate = useNavigate()
  const onClickLogo = () => {
    navigate({ to: '/' })
  }
  return (
    <React.Fragment>
      <Header
        onClickLogo={onClickLogo}
      />
      <Outlet />
    </React.Fragment>
  )
}
