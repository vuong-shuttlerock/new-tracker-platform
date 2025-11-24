import * as React from 'react';

interface IAppProps {
    data?: any,
    action?: any
}

const Child: React.FunctionComponent<IAppProps> = (props) => {
    const {data} = props
console.log("childer render")
  return (
    <>
        <h2>Child component</h2>
        <p> {data && data.abc}</p>
    </>
  );
};

export default React.memo(Child);
