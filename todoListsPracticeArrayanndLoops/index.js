

window.addEventListener('load', ()=> {


    /*addList.addEventListener('click', () => {
   window.open( //this is how you open a new window in browsers
        './newWindow/window.html', //fileName
        'addAList',
        'width=500px,height=500px' //width and height
    )
    */

    const addList = document.querySelector('#addlist');
    const modal = document.querySelector('#miniWindow');
    const closeBtn = document.querySelector('#close');

    addList.addEventListener('click', () => {
        modal.style.display = 'block'; // Show modal
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none'; // Hide modal
    });

})
