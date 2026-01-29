const URL = 'http://localhost:3000'

// GET
export async function fetchGet(section) {
  try {
    const res = await fetch(`${URL}/${section}`);
    return await res.json();

  } catch (error) {
    console.error('Error en GET:', error);
  }
}

// GET BY IS
export async function fetchGetById(id, section) {
  try {
    const res = await fetch(`${URL}/${section}/${id}`);
    return await res.json();

  } catch (error) {
    console.error('Error en GET:', error);
  }
}


// POST
export async function fetchPost(section, data) {
  try {
    const res = await fetch(`${URL}/${section}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    return true;
  } catch (error) {
    console.error('Error en POST:', error);
  }
}

//PUT
export async function fetchPut(id,section, data) {
  try {
    const res = await fetch(`${URL}/${section}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    return await res.json();
  } catch (error) {
    console.error('Error en PUT:', error);
  }
}

// DELETE
export async function fetchDelete(id,section) {
  try {
    const res = await fetch(`${URL}/${section}/${id}`, {
      method: 'DELETE'
    });

    if (res.ok) {
      return true
    } else {
      console.error('DELETE falló');
    }
  } catch (error) {
    console.error('Error en DELETE:', error);
  }
}