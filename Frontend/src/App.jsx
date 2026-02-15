import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import routing from '../Routing/Routing';
import PrivateRoute from './layouts/PrivateRoute';

function App() {
  return (
    <Router>
      <Suspense fallback={<h2>Please wait...</h2>}>
        <Routes>
          {routing.map((ele, index) => {
         if(ele.private){
          return(
               <Route
                  key={index}
                  path={ele.path}
                  element={
                    <PrivateRoute>
                      {ele.element}
                    </PrivateRoute>
                  }
                />
              );
         }
         return(
             <Route
              key={index}
              path={ele.path}
              element={ele.element}
            />
         )
})}
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;

