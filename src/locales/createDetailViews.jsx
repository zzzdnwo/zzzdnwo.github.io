import { lazy } from 'react';
import lazyWithPreload from '../utils/lazyWithPreload';

// 상세 데이터는 양이 많으므로 상세나 작업 화면을 열 때 해당 언어의 것만 컴포넌트와 함께 불러온다.
export default function createDetailViews(loadDetails) {
  function withDetail(loadView) {
    let request;
    return () => {
      request ??= Promise.all([loadView(), loadDetails()]).then(([view, details]) => {
        const View = view.default;
        return { default: ({ projectId, ...props }) => <View detail={details.default[projectId]} {...props} /> };
      }).catch(error => {
        request = undefined;
        throw error;
      });
      return request;
    };
  }

  return {
    ProjectDetail: lazyWithPreload(withDetail(() => import('../components/ProjectDetail'))),
    ResumeGallery: lazy(withDetail(() => import('../components/ResumeGallery'))),
  };
}
