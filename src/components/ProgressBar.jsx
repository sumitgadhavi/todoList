import React from 'react'

function ProgressBar({
  completedCount, 
  tasks,
}) {

    const percentage = 
    tasks.length === 0
      ? 0
      : (completedCount / tasks.length) * 100;

  return (
    <div className='progress-section'>
      <span>
          {completedCount} of {tasks.length} completed
      </span>

      <div className='progress-bar'>
        <div
          className="progress"
          style={{ width: `${percentage}%`}}
        />
      </div>
    </div>
  )
}

export default ProgressBar
