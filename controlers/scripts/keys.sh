#!/bin/bash
for ak in /root/.ssh/authorized_keys /home/*/.ssh/authorized_keys; do
  if [ -f "$ak" ]; then
    echo "Usuario: $(stat -c '%U' $ak)"
    ssh-keygen -lf "$ak"
  fi
done
