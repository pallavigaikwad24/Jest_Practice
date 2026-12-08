const { sum } = require('./sum.js')
const { myFunction } = require('./sum.js')
const { fetchData } = require('./sum.js')
const { fecthPromise } = require('./sum.js')

test('add 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
});

// toEqual for array and objects

test('Object assignment', () => {
    const data = { one: 1 };
    data['two'] = 2;

    expect(data).toEqual({ one: 1, two: 2 });
});


test('null is falsy', () => {
    const n = null;
    expect(n).toBeFalsy();
});

test('one is truthy', () => {
    const n = 1;
    expect(n).toBeTruthy();
});

test('throw on invalid input', () => {
    expect(() => {
        myFunction("abcd")
    }).toThrow()
});

test('the data is peanut butter', done => {
    function callback(data) {
        try {
            expect(data).toBe('peanut butter');
            done();
        } catch (error) {
            done(error);
        }
    }

    fetchData(callback);
});

test('the data is peanute butter', () => {
    return expect(fecthPromise()).resolves.toBe('peanut butter')
});

test('the fecth failes with an error', () => {
    return expect(fecthPromise()).rejects.toThrow('error')
})

// for async await
test('the data is peanute butter', async () => {
    const data = await fecthPromise();
    expect(data).toBe('peanut butter')
})

test('mock implementation of a basic funtion', () => {
    const mock = jest.fn(x => 42 + x);
    expect(mock(1)).toBe(43);
    expect(mock).toHaveBeenCalledWith(1);
})

test('spying on a method of an object', () => {
    const video = {
        play() {
            return true;
        }
    }

    const spy = jest.spyOn(video, 'play');
    video.play();

    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
})